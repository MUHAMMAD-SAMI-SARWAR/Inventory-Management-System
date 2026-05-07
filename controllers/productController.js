// Isay file ke sab se upar rakho aur check karo ke ye 'let' hai 'const' nahi
let products = [
    { id: 1, name: "Processor", price: 500 },
    { id: 2, name: "RAM", price: 150 }
];

exports.getAllProducts = (req, res) => {
    res.status(200).json(products);
};

exports.addProduct = (req, res) => {
    const { name, price } = req.body;
    const newProduct = {
        id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
        name: name,
        price: Number(price)
    };
    products.push(newProduct);
    res.status(201).json({ message: "Product added!", addedProduct: newProduct });
};

// DELETE Logic - Splice use kar rahay hain jo crash nahi hota
exports.deleteProduct = (req, res) => {
    const { id } = req.params;
    const productId = parseInt(id);
    
    // Index dhoondo
    const index = products.findIndex(p => p.id === productId);

    if (index !== -1) {
        products.splice(index, 1); // Array se item nikaal do
        console.log(`Successfully deleted ID: ${id}`);
        return res.status(200).json({ message: "Deleted!" });
    } else {
        console.log(`ID: ${id} not found!`);
        return res.status(404).json({ message: "Product nahi mila!" });
    }
};