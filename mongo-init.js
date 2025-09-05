// MongoDB initialization script
db = db.getSiblingDB('devhub-portfolio');

// Create collections
db.createCollection('users');
db.createCollection('files');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "createdAt": -1 });
db.files.createIndex({ "uploadedBy": 1, "createdAt": -1 });
db.files.createIndex({ "mimetype": 1 });

// Insert sample data (optional)
db.users.insertOne({
  firstName: "Admin",
  lastName: "User",
  email: "admin@devhub.com",
  password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
  role: "admin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

print('Database initialized successfully!');


