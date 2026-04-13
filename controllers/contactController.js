const asyncHandler = require("express-async-handler")
// @desc GET all contacts
// @route GET /api/contacts
// @access public

const getContact = asyncHandler(async(req,res)=>{
    res.json({message: "Get all Contacts"})
})

// @desc PUT all contacts
// @route PUT /api/contacts
// @access public

const updateContact = asyncHandler(async(req,res)=>{
    res.json({message: `Update Contact for ${req.params.id}`})
})
// @desc GET an individual contact
// @route GET /api/contacts
// @access public

const getindividualcontact = asyncHandler(async(req,res)=>{
    res.json({message: `Get Contact for ${req.params.id}`})
}
)
// @desc POST contact
// @route POST /api/contacts
// @access public

const createContact = asyncHandler(async(req,res)=>{
    console.log("This is the req body: " ,req.body)
    const{name,email,phone} = req.body
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fiels are mandantory");
    }
    res.json({message: "Create Contact"})
})
// @desc DELETE contact
// @route DELETE /api/contacts
// @access public

const deleteContact = asyncHandler(async(req,res)=>{
    res.json({message: `Delete Contact for ${req.params.id}`})
}
)
module.exports = {getContact,updateContact,getindividualcontact,createContact,deleteContact}