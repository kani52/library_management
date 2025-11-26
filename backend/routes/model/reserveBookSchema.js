const moongose=require('mongoose');

const reserveBookSchema=moongose.Schema({
    
    Name:{
        type:String
    },
    StudentID:{
        type:String
    },
    Email:{
        type:String
    },
    Bookname:{
        type:String
    },
    Feedback:{
        type:String
    },
    ReserveDate:{
        type:String
    },
    ReturnDate:{
        type:String
    }
});

const ReserveDetials=moongose.model('ReserveDetials',reserveBookSchema);
module.exports=ReserveDetials;