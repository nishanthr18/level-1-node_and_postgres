export const routeNotFound = ((_req, res)=> {
    return res.status(404).json({
        message: 'route not found!'
    })
})