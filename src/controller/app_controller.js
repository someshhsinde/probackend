import Responsehandeler from '../utils/responseHandler.js';
export const test=async(req,res)=>{
    try {
res.json({ message: 'API is working!' })

    } catch (error) {
        console.log(error)
    }
}