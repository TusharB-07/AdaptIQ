const mongoose = require('mongoose');
const Course = require('./models/Course');
require('dotenv').config();

const sampleCourse = {
  title: "Advanced Linear Algebra",
  description: "Master Matrix Transformations, Eigenvalues, and Vector Spaces with AI-assisted learning.",
  difficulty: "intermediate",
  subject: "Mathematics",
  modules: [
    {
      title: "1.1 Introduction to Vector Spaces",
      content: "A vector space is a collection of objects called vectors...",
      order: 1,
      quizQuestions: [
        {
          question: "Which of the following is a requirement for a set to be a vector space?",
          options: ["Closure under addition", "Must contain only integers", "Must be finite", "Must be 3D"],
          correct: 0,
          explanation: "Closure under addition is one of the fundamental axioms of a vector space."
        }
      ]
    },
    {
      title: "2.1 Matrix Transformations",
      content: "A linear transformation is a mapping between two vector spaces...",
      order: 2,
      quizQuestions: [
        {
          question: "What is the standard matrix for a 90-degree counter-clockwise rotation in R^2?",
          options: ["[[0, -1], [1, 0]]", "[[1, 0], [0, 1]]", "[[0, 1], [-1, 0]]", "[[1, 1], [0, 0]]"],
          correct: 0,
          explanation: "Applying the rotation formula gives [[cos 90, -sin 90], [sin 90, cos 90]]."
        }
      ]
    }
  ]
};

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");
    
    await Course.deleteMany({}); // Clear existing
    await Course.create(sampleCourse);
    
    console.log("✅ Database Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seedDB();
