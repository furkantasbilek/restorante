import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { testConnection } from './config/supabase'

// Routes
import authRoutes from './routes/auth'
import branchRoutes from './routes/branches'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173'

// Middleware
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/branches', branchRoutes)

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Restaurant AI Backend is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    })
})

// Database connection test endpoint
app.get('/api/test-db', async (req, res) => {
    try {
        const result = await testConnection()

        if (result.success) {
            res.json({
                status: 'success',
                message: result.message,
                timestamp: new Date().toISOString()
            })
        } else {
            res.status(500).json({
                status: 'error',
                message: result.message,
                error: result.error,
                timestamp: new Date().toISOString()
            })
        }
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Database connection test failed',
            error: error instanceof Error ? error.message : 'Unknown error',
            timestamp: new Date().toISOString()
        })
    }
})

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Endpoint not found',
        path: req.originalUrl,
        timestamp: new Date().toISOString()
    })
})

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Server error:', err)

    res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
        timestamp: new Date().toISOString()
    })
})

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Restaurant AI Backend running on port ${PORT}`)
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`)
    console.log(`🗄️  Database test: http://localhost:${PORT}/api/test-db`)
    console.log(`🌐 Frontend URL: ${FRONTEND_URL}`)
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`)
})