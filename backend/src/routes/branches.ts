import express from 'express'
import { supabase } from '../config/supabase'

const router = express.Router()

// Get all branches for a restaurant
router.get('/', async (req, res) => {
    try {
        const { restaurantId } = req.query

        if (!restaurantId) {
            return res.status(400).json({
                status: 'error',
                message: 'Restaurant ID gerekli'
            })
        }

        const { data: branches, error } = await supabase
            .from('branches')
            .select('*')
            .eq('restaurant_id', restaurantId)
            .order('created_at', { ascending: true })

        if (error) {
            return res.status(500).json({
                status: 'error',
                message: 'Şubeler getirilemedi',
                error: error.message
            })
        }

        res.json({
            status: 'success',
            data: branches || []
        })

    } catch (error) {
        console.error('Get branches error:', error)
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası',
            error: error instanceof Error ? error.message : 'Unknown error'
        })
    }
})

// Create new branch
router.post('/', async (req, res) => {
    try {
        const { restaurantId, name, address, password } = req.body

        // Validation
        if (!restaurantId || !name || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Restaurant ID, şube adı ve şifre gerekli',
                fields: {
                    restaurantId: !restaurantId ? 'Restaurant ID boş olamaz' : null,
                    name: !name ? 'Şube adı boş olamaz' : null,
                    password: !password ? 'Şube şifresi boş olamaz' : null
                }
            })
        }

        // Check if restaurant exists
        const { data: restaurant, error: restaurantError } = await supabase
            .from('restaurants')
            .select('id')
            .eq('id', restaurantId)
            .single()

        if (restaurantError || !restaurant) {
            return res.status(404).json({
                status: 'error',
                message: 'Restaurant bulunamadı'
            })
        }

        // Create branch
        const { data: branch, error: branchError } = await supabase
            .from('branches')
            .insert({
                restaurant_id: restaurantId,
                name,
                address: address || null,
                branch_password: password,
                is_active: true
            })
            .select()
            .single()

        if (branchError) {
            return res.status(500).json({
                status: 'error',
                message: 'Şube oluşturulamadı',
                error: branchError.message
            })
        }

        res.status(201).json({
            status: 'success',
            message: 'Şube başarıyla oluşturuldu',
            data: branch
        })

    } catch (error) {
        console.error('Create branch error:', error)
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası',
            error: error instanceof Error ? error.message : 'Unknown error'
        })
    }
})

// Update branch
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { name, address, password, isActive } = req.body

        if (!id) {
            return res.status(400).json({
                status: 'error',
                message: 'Branch ID gerekli'
            })
        }

        // Prepare update data
        const updateData: any = {}
        if (name !== undefined) updateData.name = name
        if (address !== undefined) updateData.address = address
        if (password !== undefined) updateData.branch_password = password
        if (isActive !== undefined) updateData.is_active = isActive
        updateData.updated_at = new Date().toISOString()

        // Update branch
        const { data: branch, error } = await supabase
            .from('branches')
            .update(updateData)
            .eq('id', id)
            .select()
            .single()

        if (error) {
            return res.status(500).json({
                status: 'error',
                message: 'Şube güncellenemedi',
                error: error.message
            })
        }

        if (!branch) {
            return res.status(404).json({
                status: 'error',
                message: 'Şube bulunamadı'
            })
        }

        res.json({
            status: 'success',
            message: 'Şube başarıyla güncellendi',
            data: branch
        })

    } catch (error) {
        console.error('Update branch error:', error)
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası',
            error: error instanceof Error ? error.message : 'Unknown error'
        })
    }
})

// Delete branch (soft delete - set inactive)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                status: 'error',
                message: 'Branch ID gerekli'
            })
        }

        // Soft delete - set inactive
        const { data: branch, error } = await supabase
            .from('branches')
            .update({
                is_active: false,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .select()
            .single()

        if (error) {
            return res.status(500).json({
                status: 'error',
                message: 'Şube silinemedi',
                error: error.message
            })
        }

        if (!branch) {
            return res.status(404).json({
                status: 'error',
                message: 'Şube bulunamadı'
            })
        }

        res.json({
            status: 'success',
            message: 'Şube başarıyla silindi',
            data: branch
        })

    } catch (error) {
        console.error('Delete branch error:', error)
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası',
            error: error instanceof Error ? error.message : 'Unknown error'
        })
    }
})

export default router