function mems_processor(action, mode){
	action = treat_empty_arrs(action, true);
	var postData = {action: JSON.stringify(action), mode};
	
	$.ajax({
		url: "../core/core/core_4.php",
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
		
		if(data.mode == "mems-1"){
			// console.log(data.data);
			/* let new_data = [];
			for(let i=0; i<3; i++){
				for(let j=0; j<data.data.length; j++){
					new_data[new_data.length] = data.data[j];
				}
			} */
			
			let sel_mem_id = $('#page-2 #mem-form-data-lvl-container').attr("mid"), form = $('#page-2 #mem-form-data-lvl-nav input#nxt').attr("form");
			if(data.data.length > 0 && sel_mem_id == 0){
				let struct = "<div id='header'>";
					struct += "<h3>Does this person already exist?..</h3><p>The list below is showing because of the information you entered above. This is to avoid/eliminate repetition of a member's record. Click <strong>I'm Not in the list</strong> below to Proceed/Continue if you're sure this person does not exist already. Click <strong>I'm in the list</strong> below to Abort/Cancel this process below.</p>";
				struct += "</div>";
				struct += "<div id='body' class='mems-list'>";
					// struct += compose_mem_profiles([0, data.data.length], data.data, [0, [1, 1]]);
					struct += compose_mem_profiles([0, data.data.length], data.data, [0, [1, 1]], 0, ["", true]);
				struct += "</div>";
				struct += "<div id='footer'>";
					struct += "<a href='#' class='w3-button w3-light-green'>I'm Not in the list</a>";
					struct += "<a href='#' class='w3-button w3-red'>I'm in the list</a>";
				struct += "</div>";
				$('#page-2 #mem-form-data-verify').html(struct);
				
				$('#page-2 div#page-body #mem-form-data-verify div#footer a').click(function(){
					if($(this).index() == 0){
						$('#page-2 #mem-form-data-lvl-container form#'+form).submit();
					}else{
						window.location.href = $('#page-2 #mem-form-data-lvl-nav a').attr("href");
					}
					
					return false;
				});
			}else{
				$('#page-2 #mem-form-data-lvl-container form#'+form).submit();
			}
		}
		
		if(data.mode == "mems"){
			mems_data[0] = data.data[0][0]; // [0] Main mems data, [1] Other mems data 'waiting, invite'
			grp_data = data.data[0][1];
			mems_data[0][2] = data.data[1];
			// disp_state = data.data[1];
			disp_opts[1] = mems_data[0][2][0];
			
			if(mems_data[2][0]){
				// displayAll_members();
				// prep_mems(state_obj.sel_state[2][0]);
				// process_count();
				// console.log("mems_data[0]");
				// mems_disp_state(disp_opts[1]);
			}
			let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
			$(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state.one select').val(disp_opts[1][0]);
			

			// PROFILE PAGE ->->
			var get_url = window.location.href.split("?"), url_reqs = get_url[1].split("&"), page_content = 0;
			for(let i=0; i<url_reqs.length; i++){
				let req = url_reqs[i].split("=");
				if(req[0] == "p-action"){
					if(req[1] == 3){
						page_content = 1;
					}
				}
			}
			if(page_content == 1){
				cont_email_processor();
				
				data_progress_processor($('.page-wrapper #page-main #page-body #view-mem-data:nth-child(1) div.data-progress-bar'));
			}
			// ->->

			
			// GROUPS
			// state_obj.sel_state[0][0][3][1] = levels[3][1]; // Get Current Path
			state_obj.entire_data = data.data[2];
			// console.log(state_obj.entire_data)
			let path = state_obj.grp_existing(0)+' div#prime-controls-2 div.block:nth-child(1)';
			// state_obj.sel_state[0][0][5] = [path, [0, 0]];
			state_obj.sel_state[0][0][5][0] = path;
			// state_obj = getGrp_byType(state_obj, path);
			state_obj = loadGrps(state_obj, mems_data[2][1]);
			
			$(path+' a#grp-req').click(function(event){
				// event.preventDefault();
				event.stopImmediatePropagation();
				
				// console.log(state_obj.sel_state[0][2][1]);
				let native = $(state_obj.grp_existing(0)+' div.mems-disp-state.two select').val(), type=0;
				let grp_path = [state_obj.sel_state[0][1], state_obj.sel_state[0][2][1]];
				// mems_processor([[grp_path, [disp_state, [type, native]]], [1, 3]], "mems");
				mems_processor([[grp_path, [[0, disp_opts[1]], disp_opts[2]]], [1, 3]], "mems");
		
				return false;
			});
		}
	}
	
	function errorFn(xhr, status, strErr){
		console.log("This error happened: "+strErr);
	}
}
	
function displayAll_members(){
	/* $('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(2) a').css("display", "inline-block");
	$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(1) a').css("display", "inline-block");
	
	if(start_end[1] > mems_data[0].length){
		start_end[1] = mems_data[0].length;
		$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(2) a').css("display", "none");
	}
	
	if(pag[0] == 0){
		$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(1) a').css("display", "none");
	} */
	let new_pag_data = pagination([pag, start_end, mems_data[0][0]], [1, 0]);
	pag = new_pag_data[0];
	start_end = new_pag_data[1];
	
	// sel_window_listCount(mems_data[0][0].length, mems_data[1].length);
	
	if(curr_page("page_3")){ // Attendance: We need all Active members
		disp_state = [1, [1, 1, 1, 1]];
	}
	
	mems_disp_state(disp_opts[1]);
	
	let mem_selection = $('div.mems-disp-state.three select').val();
	compose_mem_profiles(start_end, mems_data[0][0], disp_state, mem_selection, [$(page_elem_selectors().page+' div#mems-middle div.block:first'), false]);
	
	select_mems();
	
	new_pag_data = pagination([pag, start_end, mems_data[0][0]], [0, 0]);
	pag = new_pag_data[0];
	start_end = new_pag_data[1];
}