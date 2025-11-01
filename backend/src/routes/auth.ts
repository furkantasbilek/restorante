import express from 'express'
import { supabase } from '../config/supabase'

const router = express.Router()

// Restaurant Login Endpoint
router.post('/restaurant-login', async (req, res) => {
    try {
        const { restaurantId, password } = req.body

        // Demo mode: Boş değerler için otomatik demo hesabı
        if (!restaurantId && !password) {
            const { data: demoRestaurant, error: restaurantError } = await supabase
                .from('restaurants')
                .select('*')
                .eq('name', 'Demo Restaurant')
                .single()

            if (restaurantError || !demoRestaurant) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Demo restaurant bulunamadı'
                })
            }

            const { data: branches, error: branchError } = await supabase
                .from('branches')
                .select('*')
                .eq('restaurant_id', demoRestaurant.id)
                .eq('is_active', true)

            return res.json({
                status: 'success',
                message: 'Demo girişi başarılı',
                data: {
                    restaurant: demoRestaurant,
                    branches: branches || [],
                    token: 'demo-token-' + Date.now()
                }
            })
        }

        // Normal giriş
        if (!restaurantId || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Restaurant ID ve şifre gerekli'
            })
        }

        const { data: restaurant, error: restaurantError } = await supabase
            .from('restaurants')
            .select('*')
            .eq('id', restaurantId)
            .eq('restaurant_password', password)
            .single()

        if (restaurantError || !restaurant) {
            return res.status(401).json({
                status: 'error',
                message: 'Geçersiz restaurant ID veya şifre'
            })
        }

        const { data: branches, error: branchError } = await supabase
            .from('branches')
            .select('*')
            .eq('restaurant_id', restaurant.id)
            .eq('is_active', true)

        res.json({
            status: 'success',
            message: 'Restaurant girişi başarılı',
            data: {
                restaurant,
                branches: branches || [],
                token: 'restaurant-token-' + restaurant.id + '-' + Date.now()
            }
        })

    } catch (error) {
        console.error('Restaurant login error:', error)
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası'
        })
    }
})

// Branch Login Endpoint
router.post('/branch-login', async (req, res) => {
    try {
        const { branchId, password } = req.body

        if (!branchId || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Branch ID ve şifre gerekli'
            })
        }

        const { data: branch, error: branchError } = await supabase
            .from('branches')
            .select(`
        *,
        restaurant:restaurants(*)
      `)
            .eq('id', branchId)
            .eq('branch_password', password)
            .eq('is_active', true)
            .single()

        if (branchError || !branch) {
            return res.status(401).json({
                status: 'error',
                message: 'Geçersiz şube ID veya şifre'
            })
        }

        res.json({
            status: 'success',
            message: 'Şube girişi başarılı',
            data: {
                branch,
                restaurant: branch.restaurant,
                token: 'branch-token-' + branch.id + '-' + Date.now()
            }
        })

    } catch (error) {
        console.error('Branch login error:', error)
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası'
        })
    }
})

export default router