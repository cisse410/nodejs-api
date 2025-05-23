import jwt from 'jsonwebtoken'

export const auth = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1]
        const decodedToken = jwt.verify(token, 'RANDOM_SECRET_TOKEN')
        const userId = decodedToken.userId
        req.auth = {
            userId: userId
        }
    next()
    } catch (error) {
        console.log('Une erreur est survenue ', error)
        res.status(401).json({
            error: error.message,
            details: error.errors,
        })
    }
}