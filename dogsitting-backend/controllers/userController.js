const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Dog = require('../models/Dog');  // Adjust the path based on your project structure

// Generate JWT
generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};
exports.getUserProfile = async (req, res) => {
    try {
        const { id } = req.params;

        // Fetch the user by ID
        const user = await User.findById(id)
            .populate('requests') // Populate requests if needed
            .populate('offers')   // Populate offers if needed
            .populate('reviews'); // Populate reviews if needed

        // If the user doesn't exist, send a 404 error
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Return the user's profile
        res.status(200).json(user);
    } catch (error) {
        // Handle errors
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};











exports.registerOwner = async (req, res) => {
    try {
        const { name, email, password, address, phonenumber,dogs } = req.body;
        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Step 1: Create the owner user first (without dogs)
        const user = new User({
            name,
            email,
            password: hashedPassword,
            role: 'owner',
            address,
            phonenumber,
            dogs: []  // Start with an empty dogs array
        });

        // Save the user document
        await user.save();

        // Step 2: Ensure dogs are provided in the request body
        if (!dogs || dogs.length === 0) {
            return res.status(400).json({ message: 'Owner profile requires at least one dog' });
        }

        // Step 3: Create dog entries and log the creation
        const createdDogs = await Promise.all(dogs.map(async (dogData) => {
            const newDog = new Dog({
                ...dogData,
                owner: user._id, // Associate the dog with the user
            });

            const savedDog = await newDog.save(); // Save dog to the Dog collection
            return savedDog; // Return the saved dog object (not just the ID)
        }));

        // Step 4: Log the created dog objects (full objects)
        console.log('Created Dog Objects:', createdDogs);

        // Step 5: Add the entire dog objects to the user's dogs array (not just IDs)
        user.dogs = createdDogs; // Push full dog objects into the user's dogs array

        // Step 6: Save the updated user document
        await user.save(); // Ensure that the user document is saved again with the updated dogs array

        // Step 7: Respond with the created user and dogs information
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            phonenumber:user.phonenumber,
            address: user.address,
            dogs: createdDogs, // Return the full dog objects
            token: generateToken(user._id), // Assuming generateToken is defined
        });

    } catch (error) {
        console.error('Error registering owner:', error);
        res.status(400).json({ message: error.message });
    }
};



// Sitter Registration
exports.registerSitter = async (req, res) => {
    try {
        const { name, email, password, address, experience,phonenumber, bio } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

       

        // Set bio to a default value if it is empty
        const bioValue = bio || "";

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: 'sitter',
            address,
            phonenumber,
            experience,
            bio: bioValue // Use the default or provided bio
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phonenumber:user.phonenumber,
                address: user.address,
                experience: user.experience,
                bio: user.bio,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        console.error('Registration error:', error);
        res.status(400).json({ message: error.message });
    }
};


// Owner Login
exports.loginOwner = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || user.role !== 'owner') {
            return res.status(401).json({ message: 'Invalid owner credentials' });
        }

        // Verify password using bcrypt
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (isPasswordValid) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phonenumber:user.phonenumber,
                address: user.address,
                dogs: user.dogs,
                token: generateToken(user._id), // Assuming generateToken is defined
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        console.error('Error logging in owner:', error);
        res.status(500).json({ message: error.message });
    }
};


// Sitter Login
exports.loginSitter = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find sitter by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Check if the role is 'sitter'
        if (user.role !== 'sitter') {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            res.status(200).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phonenumber:user.phonenumber,
                address: user.address,
                experience: user.experience,
                bio: user.bio,
                token: generateToken(user._id) // Assuming generateToken function exists
            });
        } else {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(400).json({ message: error.message });
    }
};


// Retrieve user names by IDs
exports.getUserNamesByIds = async (req, res) => {
    try {
        const { userIds } = req.body; // Expect an array of user IDs in the request body

        if (!Array.isArray(userIds)) {
            return res.status(400).json({ message: 'userIds must be an array' });
        }

        // Find users with the provided IDs, only selecting the 'name' field
        const users = await User.find(
            { _id: { $in: userIds } },
            { name: 1 , phonenumber: 1} // Only include the 'name' field in the response
        );

        if (!users || users.length === 0) {
            return res.status(404).json({ message: 'No users found with the provided IDs' });
        }

        // Map the results to an array of { id, name }
        const userNames = users.map(user => ({ id: user._id, name: user.name }));

        // Send the response
        res.status(200).json(userNames);
    } catch (error) {
        console.error('Error fetching user names:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
