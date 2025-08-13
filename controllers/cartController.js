import { readDB, writeDB } from "../helpers/fileHelper"

export const addToCart = (req, res) => { 
   
    const result = writeDB(req.body)
    res.status(201).send("gadget added to cart")
}

export const RemoveFromCart = (req, res) => {
    const {id} = req.params;

    let cartData = readDB()
    
    cartData.cart = cartData.cart.filter('')
    
    


    

}

export const updateCartItem = (req, res) => {


}

export const getCart = (req, res) => {
     const data  = readDB();
    res.status(200).json(data.cart);
}