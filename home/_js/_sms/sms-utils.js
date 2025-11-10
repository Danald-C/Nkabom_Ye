
	
const sms_processor = (action, mode) => {
    action = treat_empty_arrs(action, true);
    var postData = {action: JSON.stringify(action), mode};
    
    $.ajax({
        url: "../core/core/core_6.php",
        type: "POST",
        data: postData,
        dataType : "json",
        beforeSend: function() {
            //message_div(duration=false);
        },
        success: successFn,
        error: errorFn,
        
        // code to run regardless of success or failure
        complete: function( xhr, status ) {
            //console.log("The request is complete!");
        }
    });
    
    function successFn(data){
    }
    
    function errorFn(xhr, status, strErr){
        console.log("This error happened: "+strErr);
    }
}