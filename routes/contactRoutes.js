const express = require("express")
const router = express.Router()

const {getContact,updateContact,getindividualcontact,createContact,deleteContact} = require("../controllers/contactController")
//GET//POST
router.route("/").get(getContact).post(createContact)

// GET AN INDIVIDUAL CONTACT
router.route("/:id").get(getindividualcontact).put(updateContact).delete(deleteContact)

module.exports = router