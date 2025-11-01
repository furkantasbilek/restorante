import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables. Please check your .env file.')
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Test connection function
export const testConnection = async () => {
    try {
        const { data, error } = await supabase
            .from('_test_connection')
            .select('*')
            .limit(1)

        if (error && error.code !== 'PGRST116') { // PGRST116 = table not found (expected)
            throw error
        }

        return { success: true, message: 'Supabase connection successful' }
    } catch (error) {
        console.error('Supabase connection error:', error)
        return {
            success: false,
            message: 'Supabase connection failed',
            error: error instanceof Error ? error.message : 'Unknown error'
        }
    }
}