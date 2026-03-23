const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
    // Feature 2: CRUD operations (Core fields)
    title: {
        type: String,
        required: [true, 'Please add a task title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    
    // Feature 3: Task status (Satisfies "mark tasks as complete/incomplete")
    status: {
        type: String,
        enum: ['pending', 'completed'],
        default: 'pending'
    },
    
    // Feature 3: Categorization
    category: {
        type: String,
        trim: true,
        maxlength: [50, 'Category cannot be more than 50 characters'],
        default: 'Personal'
    },
    
    // Feature 3: Deadlines
    deadline: {
        type: Date,
        required: [true, 'Please add a task deadline date']
    },
    
    // Feature 4: User-specific task management (THIS IS THE MOST CRUCIAL FIELD)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true })

// Pre-save middleware example (we could automatically calculate status based on date later, but let's keep it simple now)
// TaskSchema.pre('save', function(next) { ... });

module.exports = mongoose.model('Task', TaskSchema)

