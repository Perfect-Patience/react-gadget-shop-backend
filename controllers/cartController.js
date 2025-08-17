import { readDB, writeDB } from "../helpers/fileHelper.js"

export const addToCart = (req, res) => {
    const newItem = req.body;   // item to add
    let db = readDB();          // load the whole db.json

    // make sure cart exists
    if (!db.cart) {
        db.cart = [];
    }

    db.cart.push(newItem);      // add new item to cart

    writeDB(db);                // save the whole db back

    res.status(201).json({
        message: "Gadget added to cart",
        item: newItem,
        cart: db.cart
    });
};


export const RemoveFromCart = (req, res) => {
    const { id } = req.params;

    let cartData = readDB();

    // filter out the item with matching id
    cartData.cart = cartData.cart.filter(item => item.id !== id);

    // save updated cart back to file
    writeDB(cartData);

    res.status(200).json({
        message: `Item with id ${id} removed from cart`,
        cart: cartData.cart
    });
};

export const updateCartItem = (req, res) => {
    const { id } = req.params;   // cart item id
    const updates = req.body;    // partial data (only fields to change)

    let cartData = readDB();

    // find item by id
    const itemIndex = cartData.cart.findIndex(item => item.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({ message: `Item with id ${id} not found` });
    }

    // PATCH: only update provided fields
    cartData.cart[itemIndex] = {
        ...cartData.cart[itemIndex], // keep existing
        ...updates                   // overwrite with new values
    };

    writeDB(cartData);

    res.status(200).json({
        message: `Item with id ${id} patched successfully`,
        item: cartData.cart[itemIndex]
    });
};


export const getCart = (req, res) => {
     const data  =  readDB();
    res.status(200).json(data.cart);
}