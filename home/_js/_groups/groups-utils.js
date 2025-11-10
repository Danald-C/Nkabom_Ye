 
const group_processor = (action, mode) => {
	action = treat_empty_arrs(action, true);
	var postData = {action: JSON.stringify(action), mode};
	
	$.ajax({
		url: "../core/core/core_7.php",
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
		if(data.mode == "grp-1"){
			// state_obj.entire_data = data.data[0];
			state_obj.entire_data = data.data;
			
			state_obj.sel_state[0][0][3][1] = levels[3][1]; // Get Current Path
			// let path = state_obj.grp_existing(2)+' div.group-header';
			state_obj.sel_state[0][0][5][0] = state_obj.grp_existing(2)+' div.group-header';
			state_obj = loadGrps(state_obj);
		}
	}
	
	function errorFn(xhr, status, strErr){
		console.log("This error happened: "+strErr);
	}
}

const newDisp_default = (grps, elem) => {
    $(elem+' input#grp-label').val("");
    $(elem+' input#grp-label').attr("placeholder", "Type a Label for your Group/s...");
    $(elem+' div#new-grp-controls input#grp-label').val("");

    $(elem).closest('div#groups').find('section:first a:nth-child(2)').text('New');
    $(elem+' div#new-grp-controls label#grp-label-state select').val(1);
    $(elem+' div#new-grp-controls label#grp-label-strict select').val(0).attr('disabled', false);
    $(elem+' div#new-grp-controls label#grp-label-foreigners select').val(0).attr('disabled', false);
    $(elem+' ul#generate-grps').empty();
    
    $(elem+' div#progress-btn a, '+elem+' input.new-grp-btn').css("display", "none");
    $(elem+' input.new-grp-btn').val('Create Now');
    $(elem+' ul#generate-grps').empty();

    // grps.label = '';
    // grps.controls = [1, 0, 0];
    // grps.grp_arr = [];
    // grps.sel_grps = [];

    // return grps;
}