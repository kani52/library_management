const moongose=require('mongoose');

const bookSchema=moongose.Schema({
    
    Bookid:{
        type:String
    },
    Department:{
        type:String
    },
    Bookname:{
        type:String
    },
    Author:{
        type:String,
    },
    Discription:{
        type:String,
    },
    Availability:{
        type:Number
    }

});

const Book=moongose.model('Book',bookSchema);
module.exports=Book;