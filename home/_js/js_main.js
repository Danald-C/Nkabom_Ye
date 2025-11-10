// JavaScript Document


const req_queue = [0, []];

let mems_data = [[[], [], []], [], [true, 1]], disp_opts = [1, [0, [0, 0]], [1]], grp_data = [], disp_state = [], pag = [0, 10], start_end = [0, 0+10];
let refine_mems = [];

// bef_aft [0] Grp nums before&after; [1] Grp data before&after
let levels = [0, [], [], [[0, 0], [1, 1, 1]], []], lvl_grp_i = [0, 0, 0], bef_aft = [[[], []], [[], []]], transfer = [[[[[], []], [0, 0], ["", ""]], 0], [], []];

let tab_container = $("div#org-sections div#sec-2 div#org-opt-2 div#grps"), sel_tab_index = 0, sel_tab = "";
 
let disp_height = [0, 0];


$(function(){
	let lvl_grp_access = [1, 1]; // No more used
	let natives = (!$('div.mems-disp-state.three select').val()) ? 0 : $('div.mems-disp-state.three select').val();
	
	$(window).scroll(function(){
		if($(this).scrollTop()>300){
			$('.scrollToTop').fadeIn(1000);
		}else{
			$('.scrollToTop').fadeOut(1000);
		}
	});
	$('.scrollToTop').click(function(){
		$('html, body').animate({scrollTop: 0}, 1000);
		return false;
	});




	function view_pass(elem){
		var pass = elem.closest(".auth-form").find("input#user-pass");
		if(pass.val() !== ""){
			elem.toggleClass("selected");
			if(pass.attr("type") == "password"){
				pass.attr("type", "text");
			}else{
				pass.attr("type", "password");
			}
			pass.focus();
		}
	}
	
	$("span#close").click(function(){
		var the_modal = $(this).closest('div.screen-overlay');
		the_modal.css("display", "none");
		
		return false;
	});
	
	
	
	
	
	
	$("span.password-view").click(function(){
		var pass = $(this).closest(".auth-form").find("input#user-pass");
		if(pass.val() !== ""){
			$(this).toggleClass("selected");
			if(pass.attr("type") == "password"){
				pass.attr("type", "text");
			}else{
				pass.attr("type", "password");
			}
			pass.focus();
		}
	});
});





function select_mems(){
	$(".mems-list ul#wrap-list li div.profile-nav a:nth-child(1)").click(function(event){
		event.preventDefault();
		event.stopImmediatePropagation();
		
		let mem_id = Number($(this).closest("li").attr("id")), mode = 0;
		if(!$(this).is('.selected')){
			$(this).addClass("selected");
			// mems_data[1] = selected_list(mem_id, mems_data[1]); // Add
		}else{
			$(this).removeClass("selected");
			mode = 1;
		}
		mems_data[1] = selected_list(mem_id, mems_data[1], mode); // Remove
		
		let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
		
		if(curr_page("page_2")){
			mems_options(mems_data[2][1]);
			mems_options(mems_data[2][1], [0, 1]);
			
			process_count();

			$(prime_controls+'2 div.block:nth-child(2)').css('display', 'none');
			if(mems_data[1].length > 0){
				$(prime_controls+'2 div.block:nth-child(2)').css('display', 'inline-block');
			}
			
			$(prime_controls+'2 div.block:nth-child(2) a#sms').click(function(event){
				event.preventDefault();
				event.stopImmediatePropagation();
				
				let message = "we hope you are doing alright.";
				let html_data = "<div id='mem-action-page'>";
					html_data += "<div id='comp-message'><textarea>"+message+"</textarea><a href='#' class='btn green'>Set</a></div>";
					html_data += "<div id='message-opts'>";
						html_data += "<label><input type='radio' name='type' value=0 /> Personalized</label><label><input type='radio' name='type' value=1 checked /> Generalized</label> <label>Send By: <select title='Who is sending this message?..'><option value=0>Organization</option><option value=1>Level</option><option value=2 selected>Group</option><option value=3>User</option></select></label>";
					html_data += "</div>";
					html_data += "<div id='message-box'><div><textarea id='0'>Hello, "+message+"</textarea></div><a href='#' class='btn green'>Send Now</a></div>";
				html_data += "</div>";
				$('div#screen-overlay-2').css("display", "block").find('div#overlay-body').html(html_data).find('div#mem-action-page').css( {width: "50%", height: "550px", margin: "50px auto", padding: "10px", backgroundColor: "#fff", border: "1px solid #ccc", overflow: "auto"} );
				
				$('div#screen-overlay-2 div#mem-action-page div#comp-message a.green').click(function(){
					let text = $(this).closest('div#mem-action-page').find('div#comp-message textarea').val();
					let type = $(this).closest('div#mem-action-page').find('div:nth-child(2) input[type=radio]:checked').val(), initials = "Hello", sel_mems_data = get_mems_data(mems_data[0][0], mems_data[1]), comp_html = "", send = "<a href='#' class='btn green'>Send Now</a>";
					
					if(type == 1){
						$('div#screen-overlay-2 div div#message-box div').html("<textarea id='0'>"+initials+", "+text+"</textarea>");
					}else{
						for(let i=0; i<sel_mems_data.length; i++){
							comp_html += "<textarea id='"+sel_mems_data[i][0].id+"'>"+initials+" "+sel_mems_data[i][0].name[0]+", "+text+"</textarea>";
						}
						$('div#screen-overlay-2 div div#message-box div').html(comp_html);
					}
					
					return false;
				});
				
				$('div#screen-overlay-2 div#mem-action-page div#message-opts input[type=radio]').change(function(){
					let text = $(this).closest('div#mem-action-page').find('div#comp-message textarea').val();
					let initials = "Hello", sel_mems_data = get_mems_data(mems_data[0][0], mems_data[1]), comp_html = "", send = "<a href='#' class='btn green'>Send Now</a>";
					
					if($(this).val() == 1){
						$('div#screen-overlay-2 div div#message-box div').html("<textarea id='0'>"+initials+", "+text+"</textarea>");
					}else{
						for(let i=0; i<sel_mems_data.length; i++){
							comp_html += "<textarea id='"+sel_mems_data[i][0].id+"'>"+initials+" "+sel_mems_data[i][0].name[0]+", "+text+"</textarea>";
						}
						$('div#screen-overlay-2 div div#message-box div').html(comp_html);
					}
				});
				
				$('div#screen-overlay-2 div#mem-action-page div#message-box a.green').click(function(event){
					event.preventDefault();
					event.stopImmediatePropagation();
					
					let message_data = [];
					let sent_by = $('div#screen-overlay-2 div#mem-action-page div#message-opts label:nth-child(3) select').val();
					$(this).closest('div#message-box').find('div textarea').each(function(){
						let receipients = ($(this).attr('id') == 0) ? mems_data[1] : [$(this).attr('id')];
						message_data[message_data.length] = [$(this).val(), receipients, [sent_by]];
					});

					$(this).closest('div#screen-overlay-2').css("display", "none");
					sms_processor([[0, message_data], 1], "sms-1");
				});
				
				return false;
			});
		}
		if(curr_page("page_3")){
			att_opts[2][0][1] = mems_data[1].length;

			let http_action = [0, 0, 0];
			att_opts[2][1] = [];
			if(mems_data[1].length > 0){ // Not empty list
				defaultAtt_page();
				att_opts[1][4] = 0; // Tmp
				http_action = [1, 1, 1];
			}else{ // Empty list, remove Att session
				if(!att_opts[1][6].includes(1)){ // Create 4 All Not Activated
					http_action = [1, 1, 2];
					
					// console.log(att_opts[1]);
					let att_data = getSess_col(att_opts[1][1], att_opts[1][2][1]);
					att_opts[2][1][att_opts[2][1].length] = [[att_opts[1][1], [att_data[2][1][1]]], 1];
				}else{
					http_action[1] = 1;
				}
			}
			process_count();
			let desc_data = [[[mems_data[1], att_opts[1], state_obj.sel_state[0][0]], att_opts[2][1]], http_action[2]];
			att_processReq_traffic([[desc_data, http_action[0]], "att-1"], http_action[1]); // Manage Att Request traffic
		}
		if(curr_page("page_0")){
			show_grps(sel_tab_index-1);
		}
		
		return false;
	});
}
	
function data_progress_processor(prog_container){
	prog_container.find('span').animate( {"width": (prog_container.width()/5)*Number(prog_container.attr('id'))+"px"} );
}

// Only for Display Member Profile page
function cont_email_processor(){
	let sel_mem_id = $('.page-wrapper #page-main #page-body #view-mem-data').attr('uid');
	
	for(let i=0; i<mems_data[0][0].length; i++){
		if(sel_mem_id == mems_data[0][0][i][0]["id"]){
			let struct = "";
			for(let j=0; j<mems_data[0][0][i][0]["contact"].length; j++){
				struct += "<div id='"+mems_data[0][0][i][0]["contact"][j][0]+"' class='contacts' title='";
				struct += (mems_data[0][0][i][0]["contact"][j][2] == 1) ? "Primary" : "Secondary";
				struct += "'><div><a href='#' class='indicator";
				struct += (mems_data[0][0][i][0]["contact"][j][2] == 1) ? " active" : " inactive";
				struct += "'></a></div><div>"+mems_data[0][0][i][0]["contact"][j][1]+"</div>";
				if(mems_data[0][0][i][0]["contact"][j][2] == 0){
					struct += "<a href='#' class='Clear' title='Clear'>&#x2715;</a>";
				}
				struct += "<br style='clear: both;' />";
				struct += "</div>";
			}
			struct += "<input type='tel' name='contact' placeholder='Add a Contact (xxxxxxxxxx)' /><a href='#' class='add'>Add</a>";
			$('.page-wrapper #page-main #page-body #view-mem-data .mem-data tr#contact td:nth-child(2)').html(struct);
			
			struct = "";
			for(let j=0; j<mems_data[0][0][i][0]["email"].length; j++){
				struct += "<div id='"+mems_data[0][0][i][0]["email"][j][0]+"' class='contacts' title='";
				struct += (mems_data[0][0][i][0]["email"][j][2] == 1) ? "Primary" : "Secondary";
				struct += "'><div><a href='#' class='indicator";
				struct += (mems_data[0][0][i][0]["email"][j][2] == 1) ? " active" : " inactive";
				struct += "'></a></div><div>"+mems_data[0][0][i][0]["email"][j][1]+"</div>";
				if(mems_data[0][0][i][0]["email"][j][2] == 0){
					struct += "<a href='#' class='Clear' title='Clear'>&#x2715;</a>";
				}
				struct += "<br style='clear: both;' />";
				struct += "</div>";
			}
			struct += "<input type='tel' name='email' placeholder='Add an Email (name@example.com)' /><a href='#' class='add'>Add</a>";
			$('.page-wrapper #page-main #page-body #view-mem-data .mem-data tr#email td:nth-child(2)').html(struct);
		}
	}
	
	// Add when typing
	$('.page-wrapper #page-main #page-body #view-mem-data div.mem-data tr.contacts td input').keyup(function(event){
		let data_type = ($(this).attr('name') == "contact") ? 1 : 0;
		if(event.key == "Enter" && $(this).val() != ""){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			let act_type = 1; // 1: Add, 0: Clear/Remove, 2: Make Active
			let action_data = [[[$(this).val(), data_type], [sel_mem_id, $(this).closest('div.contacts').attr('id')]], act_type];
			mems_processor([[action_data, [[0, disp_opts[1]], disp_opts[2]]], [0, 1]], "mems");
		}
	});
	// Add when btn clicked
	$('.page-wrapper #page-main #page-body #view-mem-data div.mem-data tr.contacts td a.add').click(function(){
		let input = $(this).closest('td').find('input'), data_type = (input.attr('name') == "contact") ? 1 : 0;
		if(input.val() != ""){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			let act_type = 1; // 1: Add, 0: Clear/Remove, 2: Make Active
			let action_data = [[[input.val(), data_type], [sel_mem_id, $(this).closest('div.contacts').attr('id')]], act_type];
			mems_processor([[action_data, [[0, disp_opts[1]], disp_opts[2]]], [0, 1]], "mems");
			
			return false;
		}
	});
	
	// Clear
	$('.page-wrapper #page-main #page-body #view-mem-data div.mem-data tr.contacts td div.contacts a.Clear').click(function(){
		let act_type = 0; // 1: Add, 0: Clear/Remove, 2: Make Active
		let input = $(this).closest('td').find('input'), data_type = (input.attr('name') == "contact") ? 1 : 0;
		let action_data = [[["", data_type], [sel_mem_id, $(this).closest('div.contacts').attr('id')]], act_type];
		mems_processor([[action_data, [[0, disp_opts[1]], disp_opts[2]]], [0, 1]], "mems");
		
		return false;
	});
	
	// Change Active state
	$('.page-wrapper #page-main #page-body #view-mem-data div.mem-data tr.contacts td div.contacts div a').click(function(){
		let act_type = 2; // 1: Add, 0: Clear/Remove, 2: Make Active
		let input = $(this).closest('td').find('input'), data_type = (input.attr('name') == "contact") ? 1 : 0;
			// console.log($(this).closest('tr.contacts').attr('id'));
		let action_data = [[["", data_type], [sel_mem_id, $(this).closest('div.contacts').attr('id')]], act_type];
		mems_processor([[action_data, [[0, disp_opts[1]], disp_opts[2]]], [0, 1]], "mems");

		return false;
	});
}

function mems_disp_state(disp_state){
	// console.log("Okay, we're there.");
	$('div.mems-disp-state.mems-type div').css("display", "none");
	$('div.mems-disp-state.mems-type div:nth-child('+(Number(disp_state[0])+1)+')').css("display", "block").find('a').removeClass('selected');
	for(let i=0; i<disp_state[1].length; i++){
		if(disp_state[1][i] == 1){
			$('div.mems-disp-state.mems-type div:nth-child('+(Number(disp_state[0])+1)+') a:nth-child('+(i+1)+')').addClass('selected');
		}
	}
}

function selected_list(value, arr_data, type=0){
	if(type == 0){
		arr_data[arr_data.length] = value;
	}else{
		let val_state = val_exist_2(value, arr_data);
		if(val_state[0] == 1){
			arr_data.splice(val_state[1], 1);
		}
	}

	let clean_data = [];
	for(let i=0; i<arr_data.length; i++){
		if(arr_data[i] != "" && arr_data[i] != null && arr_data[i] != undefined){
			clean_data[clean_data.length] = arr_data[i];
		}
	}
	
	return clean_data;
}
	
	
function pagination(control_data, mode=[0, 0]){
	// Pagination
	
	if(mode[0] == 1){
		$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(2) a').css("display", "inline-block");
		$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(1) a').css("display", "inline-block");
		
		control_data[1][1] = control_data[2].length;
		if(control_data[1][1] > control_data[2].length){
			$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(2) a').css("display", "none");
		}
		
		if(control_data[0][0] == 0){
			$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(1) a').css("display", "none");
		}
	}else{
		$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div:nth-child(1) a').css("display", "none");
		$('.page-wrapper #page-main #page-body #mems-bottom div.pagination div a').click(function(){
			// let call_funcs = [displayAll_members(), att_list_disp([false, false])];
			let call_funcs = [displayAll_members(), att_list_disp()];
			
			if($(this).closest('div').index() == 0){
				control_data[0][0] -= 1;
			}else{
				control_data[0][0] += 1;
			}
			control_data[1] = [(control_data[0][0]*control_data[0][1]), (control_data[0][0]*control_data[0][1])+control_data[0][1]];
			
			call_funcs[mode[1]];
			
			return false;
		});
	}
	
	return [control_data[0], control_data[1]];
}	
		
function make_cookie(cookie_set, mode){	
	var thisDate = new Date();
	var thisCookie = document.cookie.split("; ");
	
	if(mode == "set"){
		thisDate.setMonth(thisDate.getMonth()+1);
		for (var key in cookie_set){
			if(cookie_set.hasOwnProperty(key)){
				var saveCookie = key+"=" + cookie_set[key] + ";";
				saveCookie += "path=/;";
				saveCookie += "expires=" + thisDate.toGMTString() + ";";
				saveCookie += "expires=SameSite=None; Secure";
				document.cookie = saveCookie;
			}
		}
	}
	
	if(mode == "check"){
		//var outMsg = "";
		var matched = [];
		for(var i=0; i<thisCookie.length; i++){
			for (var key in cookie_set){
				if(cookie_set.hasOwnProperty(key)){
					if(thisCookie[i].split("=")[0] == key){
						//outMsg += "Cookie name is '";
						//outMsg += thisCookie[i].split("=")[0];
						//outMsg += "', and the value is '" + thisCookie[i].split("=")[1] + "'<br />";
						matched[i] = thisCookie[i].split("=")[0];
					}
				}
			}
		}
		return (matched.length != 0) ? true : false;
	}
	
	if(mode == "get"){
		for (var i=0; i<thisCookie.length; i++) {
			if (cookie_set == thisCookie[i].split("=")[0]) {
				return thisCookie[i].split("=")[1];
			}
		}
	}
	
	if(mode == "remove"){
		cookieCount = thisCookie.length;
		thisDate.setDate(thisDate.getDate()-1);
		for(var i=0; i<cookieCount; i++){
			for (var key in cookie_set){
				if(cookie_set.hasOwnProperty(key)){
					if(thisCookie[i].split("=")[0] == key){
						var cookieName = thisCookie[i].split("=")[0];
						document.cookie = cookieName + "=;path=/;expires=" + thisDate.toGMTString();
					}
				}
			}
		}
	}
}
	
function date_str(date, date_data=["", 0]){
	const get_date = new Date(date);
	let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
	let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
	
	if(date_data[1] == 0){
		date_data[0] += days[get_date.getDay()];
		return date_str(date, [date_data[0], 1]);
	}
	if(date_data[1] == 1){
		date_data[0] += " "+months[get_date.getMonth()];
		return date_str(date, [date_data[0], 2]);
	}
	if(date_data[1] == 2){
		let new_supScript = "";
		
		let day_num = get_date.getDate();
		// console.log(day_num);
		switch((day_num.toString().slice(1) == "") ? day_num.toString() : day_num.toString().slice(1)){
			case "1":
				new_supScript = (day_num > 10 && day_num < 14) ? "th" : "st";
				break
			case "2":
				new_supScript = "nd";
				break
			case "2":
				new_supScript = "rd";
				break
			default:
				new_supScript = "th";
		}
		date_data[0] += " "+day_num+new_supScript;
		return date_str(date, [date_data[0], 3]);
	}
	if(date_data[1] == 3){
		date_data[0] += ", "+get_date.getFullYear();
		return date_data[0];
	}
}


function val_exist(var_1, var_2){
	for(var i=0; i<var_2.length; i++){
		if(var_1 == var_2[i]){
			return true;
		}
	}
	return false;
}
function val_exist_2(var_1, var_2){
	for(var i=0; i<var_2.length; i++){
		if(var_1 == var_2[i]){
			return [1, i];
		}
	}
	return [0, 0];
}


function sel_window_listCount(all, sel){
	let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
	// console.log(all);
	$(prime_controls+'1 div.block span.list-count:nth-child(1)').text(all);
	$(prime_controls+'1 div.block span.list-count:nth-child(2)').text(sel);
}


function reverse_arr(in_data){
	let out_data = [];
	if(in_data.length > 0){
		for(let i=in_data.length-1; i>=0; i--){
			out_data[out_data.length] = in_data[i];
		}
	}
	
	return out_data;
}


function arr_equal(arr_1, arr_2, n=0){
	if(arr_1.length != arr_2.length)
		return false;
	
	if(n < arr_1.length){
		if(arr_1[n] != arr_2[n]){
			return false;
		}else{
			return arr_equal(arr_1, arr_2, n+=1);
		}
	}else{
		return true;
	}
}


function treat_empty_arrs(in_arr, mode=true){
	if(mode){
		if(in_arr.length == 0){
			in_arr[in_arr.length] = "";
		}else{
			for(var i=0; i<in_arr.length; i++){
				if(typeof in_arr[i] === "object"){
					if(in_arr[i].length == 0){
						in_arr[i][in_arr[i].length] = "";
					}else{
						treat_empty_arrs(in_arr[i], mode);
					}
				}
			}
		}
	}else{
		if(in_arr.length == 1 && in_arr[0] == ""){
			in_arr = [];
		}else{
			for(var i=0; i<in_arr.length; i++){
				if(typeof in_arr[i] === "object"){
					if(in_arr[i].length == 1 && in_arr[i][0] == ""){
						in_arr[i] = [];
					}else{
						treat_empty_arrs(in_arr[i], mode);
					}
				}
			}
		}
		// console.log("...............");
	}
		
	return in_arr;
}


function curr_page(str){
	//var get_url = window.location.href.split("?")[1], state = false;
	var get_url = window.location.href.split("?")[0], state = false;
	
	if(get_url != ""){
		let page_name_1 = get_url.split(".")[0].split("/")[get_url.split(".")[0].split("/").length-1];
		let page_name_2 = get_url.split("/")[get_url.split(".")[0].split("/").length-1];
		//console.log(page_name_2);
		
		if(page_name_1 == str || page_name_2 == str){
			state = true;
		}
	}
	
	return state;
}
	
	
function get_mems_data(all_set, sel_set){
	let get_data = [];
	for(let i=0; i<sel_set.length; i++){
		for(let j=0; j<all_set.length; j++){
			if(sel_set[i] == all_set[j][0]["id"]){
				get_data[get_data.length] = all_set[j];
			}
		}
	}
	
	return get_data;
}
	
function compose_mem_profiles(start_end, mems_fileData, disp_state, mem_selection, result=["", false]){
	if(mem_selection > 0){
		for(let i=0; i<mems_fileData.length; i++){
			let sel_mem_status = mems_data[1].includes(Number(mems_fileData[i][0].id));
			if(mem_selection == 1){
				if(sel_mem_status){ // Selected only
					refine_mems[refine_mems.length] = mems_fileData[i];
				}
			}
			if(mem_selection == 2){ // Non-Selected only
				if(!sel_mem_status){
					refine_mems[refine_mems.length] = mems_fileData[i];
				}
			}
		}
	}else{ // All
		refine_mems = mems_fileData;
	}

	let struct = "<ul id='wrap-list'>";
	if(refine_mems.length > 0){
		for(let i=start_end[0]; i<start_end[1]; i++){
			let name = refine_mems[i][0].name;
			let id = refine_mems[i][0].id;
			
			let birthday = display_birthday(refine_mems[i][0].dob[5]);
			
			var get_url = window.location.href+"&p-action=3&on="+id;
			
			struct += "<li id='"+refine_mems[i][0].id+"' class='mem-row' style='border: 3px solid ";
			// struct += mem_border_color(refine_mems[i], disp_state);
			struct += mem_border_color(refine_mems[i], disp_opts[1]);
			
			struct += ";'>";
				struct += "<div class='mem-left mem-sides'>";
					struct += "<div class='profile-pic' title='"+(birthday[0] !== "" ? birthday[0] : "")+"'>";
						struct += "<div><img src='../"+refine_mems[i][0].img[2]+"' style='width: 100%;' /></div>";
						struct += "<div id='"+refine_mems[i][0].status[2]+"' class='data-progress-bar'><span></span><br style='clear: both;' /></div>";
					struct += "</div>";
					struct += "<div class='profile-nav'>";
						struct += "<a href='#' class='";
						struct += (mems_data[1].includes(Number(refine_mems[i][0].id))) ? "selected" : "";
						struct += "'></a>";
						struct += "<a href='"+get_url+"'>"+name[0];
						struct += " <strong>["+refine_mems[i][0].id+"]</strong> ";
						struct += i+1;
						struct += "<div class='birthday-layout-1 "+birthday[1]+"'></div></a>";
					struct += "</div>";
				struct += "</div>";
				struct += "<div class='mem-right mem-sides'>";
				struct += "</div>";
			struct += "<br style='clear: both;' />";
			struct += "</li>";
		}
	}
	struct += "<br style='clear: both;' />";
	struct += "</ul>";
	
	if(result[1]){
		return struct;
	}else{
		result[0].html(struct);
		
		result[0].find("ul li").each(function(){
			data_progress_processor($(this).find('div.profile-pic div.data-progress-bar'));
		});
		
		/* $('div.mems-disp-state.three select').change(function(event){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			compose_mem_profiles(start_end, mems_fileData, disp_state, $(this).val(), result);
		}); */
	}
}
	
	
function display_birthday(data){
	let bd_mess = ["", ""];
	if(data[0][0] == 1){
		if(data[0][1] == 1){
			if(data[data[0][1]][0] == 1){
				bd_mess[0] += "Yesterday, "+data[4][0];
				bd_mess[0] += " was your Birthday.";
				
				bd_mess[1] = "birthday-1-1";
			}else{
				passed_suffix = (data[data[0][1]][1] == 1) ? "" : "s";
				bd_mess[0] += "Your Birthday was "+data[data[0][1]][1];
				bd_mess[0] += " day"+passed_suffix+" ago.";
				bd_mess[0] += " On "+data[4][0]+".";
				
				bd_mess[1] = "birthday-1-2";
			}
		}
		if(data[0][1] == 2){
			bd_mess[0] += "Hurray!!! Today, ";
			bd_mess[0] += data[4][0]+" is your Birthday...";
			bd_mess[0] += "Congratulations!! ";
			bd_mess[0] += "<em>You are "+data[4][1]+" years old.</em>";
			
			bd_mess[1] = "birthday-2";
		}
		if(data[0][1] == 3){
			if(data[data[0][1]][0] == 1){
				bd_mess[0] += "Tomorrow, "+data[4][0];
				bd_mess[0] += " is your Birthday..!!";
				
				bd_mess[1] = "birthday-2-1";
			}else{
				coming_suffix = (data[data[0][1]][1] == 1) ? "" : "s";
				bd_mess[0] += data[data[0][1]][1]+" day"+coming_suffix;
				bd_mess[0] += " remaining to your Birthday..";
				bd_mess[0] += " On "+data[4][0];
				
				bd_mess[1] = "birthday-2-2";
			}
		}
	}
	
	return bd_mess;
}

function mem_border_color(mems_fileData, disp_state){
	let struct = "";
	// console.log(disp_state[0]);
	if(disp_state[0] == 1){ // Only in the Actives
		if(mems_fileData[0].user[1] == 1){ // Admin
			struct += "#000";
		}else if(mems_fileData[0].user[1] == 2){ // Super U
			struct += "red";
		}else if(mems_fileData[0].user[1] == 3){ // Ordinary U
			struct += "green";
		}else{ // Member
			struct += "#fff";
		}
	}else if(disp_state[0] == 2){
		for(let j=0; j<mems_fileData[0].register.length; j++){
			if(mems_fileData[0].register[j][4] == 1){ // Most recent/active record
				switch(Number(mems_fileData[0].status[0])){
					case 1: // Always Present
						struct += "green";
						break;
					case 2: // Absent few times
						struct += "yellow";
						break;
					case 3: // Absent a lot of times
						struct += "orange";
						break;
					default: // Always Absent
						struct += "red";
				}
			}
		}
	}else if(disp_state[0] == 3){ // Only in the Inactives
		for(let j=0; j<mems_fileData[0].register.length; j++){
			if(mems_fileData[0].register[j][4] == 1){ // Most recent/active record
				switch(Number(mems_fileData[0].register[j][3])){
					case 2: // Manually turned off by U (mem is alive)
						struct += "yellow";
						break;
					case 3: // Manually turned off by U (mem is dead)
						struct += "#000";
						break;
					default: // Automatically turned off by Sys (mem is alive)
						struct += "blue";
				}
			}
		}
	}else if(disp_state[0] == 4){ // Only in the Superiors
		struct += "orange";
	}else if(disp_state[0] == 5){ // Birthday
		let bd_data = mems_fileData[0].dob[5];
		if(bd_data[0][0] == 1){
			if(bd_data[0][1] == 1){
				if(bd_data[bd_data[0][1]][0] == 1){
					struct += "#ff66cc"; // Yesterday
				}else{
					struct += "#f05c5c"; // Passed
				}
			}
			if(bd_data[0][1] == 2){
				struct += "#73f280"; // Today
			}
			if(bd_data[0][1] == 3){
				if(bd_data[bd_data[0][1]][0] == 1){
					struct += "#ffff80"; // Tomorrow
				}else{
					struct += "#ffc266"; // Later
				}
			}
		}
	}else if(disp_state[0] == 6){ // Waiting
		struct += "#73f280";
	}else if(disp_state[0] == 7){ // Invitations
		// 1: Incoming/Received (Green)
		// 2: Outgoing/Sent (Red)
	}else{ // Only in the All
		for(let j=0; j<mems_fileData[0].register.length; j++){
			if(mems_fileData[0].register[j][4] == 1){
				switch(Number(mems_fileData[0].register[j][3])){
					case 1: // Active
						struct += "green";
						break;
					default: // Automatically turned off by Sys (mem is alive)
						struct += "orange";
				}
			}
		}
	}

	return struct;
}






const page_elem_selectors = () => ({
	page: '.page-wrapper #page-main #page-body'
})



const mems_options = (mode, type=[0, 0]) => { // 0: Exit / 1: Enter
	let prime_controls = state_obj.grp_existing(0)+' div#prime-controls-';
	let elem_byId = 'mems';
	if(mode == 2){
		elem_byId = 'atts';
	}
	let path = prime_controls+'3 div#'+elem_byId;
	
	
	if(mode == 1){ // In the Members Page
		if(type[1] == 0){
			if(mems_data[1].length > 0){
				$(path+' *').css('display', 'inline-block');
				$(path).css('display', 'inline-block');
				// console.log($(path+' *').css('display'))
				
				let appliedClass = $(path+' div#arrow').attr('class').split(' ');
				if(!appliedClass.includes('exit') && !appliedClass.includes('enter')){
					$(path+' div#arrow').addClass('exit');
				}
			}else{
				mems_options(mode, [0, 3]);
			}
		}
		if(type[1] == 1){
			if(mems_data[1].length > 0){
				$(path+' div#arrow').click(function(event){
					// event.preventDefault();
					event.stopImmediatePropagation();
					
					let appliedClass = $(this).attr('class').split(' ');
					// console.log(state_obj.sel_state);
					if(appliedClass.includes('exit')){
						if(appliedClass.includes('on')){ $(this).removeClass('on'); }else{ $(this).addClass('on'); }
					}
					if(appliedClass.includes('enter')){
						// We Drop members here..
						state_obj.sel_state[0][0][5][1] = [1, 1];
						// let native = $(state_obj.grp_existing(0)+' div.mems-disp-state.three select').val()
						let type=0;
						disp_opts[2][0] = $(state_obj.grp_existing(0)+' div.mems-disp-state.three select').val()
						mems_processor([[[state_obj.sel_state[0], mems_data[1]], [disp_opts[1], [type, disp_opts[2][0]]], [1, disp_opts[2][0]]], [0, 3]], "mems");

						mems_data[1] = [];
						mems_options(mode, [0, 3]);
					}
				});
			}
		}
		if(type[1] == 2){
			if(mems_data[1].length > 0){
				if($(prime_controls+'2 div.block:nth-child(1) select#label').val() == null){
					$(path+' *').css('display', 'none');
					// $(path).css('display', 'none');
					// console.log($(path+' *').css('display'));
				}else{
					let appliedClass = $(path+' div#arrow').attr('class').split(' ');
					if(appliedClass.includes('exit')){
						if(appliedClass.includes('on')){
							$(path+' div#arrow').attr('class', '');
							$(path+' div#arrow').addClass('enter').addClass('on').css('display', 'inline-block');
						}else{
							mems_options(mode, [0, 4]);
						}
						// console.log("Exit");
					}else{
						mems_options(mode, [1, 4]);
					}
					$(path+' a').css('display', 'none');
				}
			}
		}
		if(type[1] == 3){
			$(path+' div#arrow').attr('class', '');
			$(path+' *').css('display', 'none');
		}
		if(type[1] == 4){
			$(path+' a#grp-req').css("display", "inline-block");
			if(type[0] == 1){
				$(path+' div#arrow').css('display', 'inline-block');
			}else{
				$(path+' div#arrow').css('display', 'none');
				// console.log("Arrow here..");
			}
		}
		if(type[1] == 5){
			// console.log("Show now..");
			$(prime_controls+'1 div.block:nth-child(2), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state').css('display', 'inline-block');
		}
	}
	
	if(mode == 2){ // In the Attendance Page
		if(type[1] == 0){
			if(type[0] == 0){
				if($(prime_controls+'1 div.block select#mode').val() == 1){
					$(path).css('display', 'none');
				}
				
			}
			if(type[0] == 1){
				$(path).css('display', 'inline-block');
				$(path+' div#set-1').css('display', 'inline-block');
				$(path+' div#set-2, '+path+' div#set-3, '+path+' div#set-4').css('display', 'none');
			}
			if(type[0] == 2){
				$(path+' div#set-1').css('display', 'none');
				$(path+' div#set-2, '+path+' div#set-3').css('display', 'inline-block');
			}
			if(type[0] == 3){
				$(path+' div#set-1').css('display', 'inline-block');
				$(path+' div#set-2, '+path+' div#set-3, '+path+' div#set-4').css('display', 'none');
			}
			if(type[0] == 4){
				$(path+' div.opts').css('display', 'none');
			}
		}

		if(type[1] == 1){
			if(type[0] == 0){
				$(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(1), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(2), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(3) span:nth-child(1), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(3) span:nth-child(2), '+prime_controls+'1 div.block:nth-child(4)').css('display', 'none');
				$(prime_controls+'1 div.block:nth-child(2) span:nth-child(1)').css('display', 'inline-block');
			}
			if(type[0] == 1){
				$(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state, '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(3) span:nth-child(2), '+prime_controls+'1 div.block:nth-child(4)').css('display', 'inline-block');
				$(prime_controls+'1 div.block:nth-child(2) span:nth-child(1), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(1), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(2), '+prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(3) span:nth-child(1)').css('display', 'none');
				// console.log($(prime_controls+'1 div.block:nth-child(2) select:nth-child(2)').css('display'));
			}
		}
	}
}




// ->->->->->	GROUPS	->->->->->
// ->->->->->->->->->->->->->->->
let getState_obj = () => ({
	new: {
		label: '',
		controls: [1, 0, 0],
		grp_arr: [],
		sel_grps: []
	},
	existing: [],
	entire_data: [[[], 0], [], [], []],
	elem_sel: page_elem_selectors().page,
	grp_wrapper: [page_elem_selectors().page+' div#mems-top', page_elem_selectors().page+' div#mems-middle', page_elem_selectors().page+' div#groups'],
	grp_new(){ return this.grp_wrapper[2]+' section:nth-child(2) div#new-grp' },
	grp_existing(i){ return [this.grp_wrapper[0]+'', this.grp_wrapper[1]+'', this.grp_wrapper[2]+' section:nth-child(2) div#view-grps'][i] },
	sel_state: [[[0, 1, 1, [0, [["Local/Home", true, []], 0]], "", ["", [0, 0]]], [0, 0, 0], [0, 1], [0, 1]], [[], []], [[[], 0], 0]],
	sel_mems: [[], []]
})

const loadGrps = (state_obj, mode=0) => { // Mode: 0 'Groups page'; >= 1 'Other pages'
	state_obj = getGrp_byType(state_obj);
	
	state_obj = generateExisting(state_obj, mode);
	
	$(state_obj.sel_state[0][0][5][0]+' select#type-1').change(function(e){
		e.preventDefault();
		e.stopImmediatePropagation();
		
		// console.log("Broke here three")
		state_obj.sel_state[0][0][0] = Number($(this).val()); // Type 1: Home
		state_obj.sel_state[2] = [[[], 0], 0];
		state_obj.sel_state[0][0][5][1] = [0, 0]
		selLabel_state(state_obj);

		$(state_obj.sel_state[0][0][5][0]+' select#type-1-0-0').val(1).css("display", "none");
		$(state_obj.sel_state[0][0][5][0]+' select#type-1-1-0').val(1).css("display", "none");
		if($(this).val() == 1){ // Display Status when Foreign selected
			$(state_obj.sel_state[0][0][5][0]+' select#type-1-1-0').css("display", "inline-block");
			state_obj.sel_state[0][0][2] = 1; // Change: 1 Subscribed
		}else{
			state_obj.sel_state[0][0][1] = 1; // Type 2: Local
			$(state_obj.sel_state[0][0][5][0]+' select#type-1-0-0').css("display", "inline-block");
		}
		
		state_obj = getGrp_byType(state_obj);
		state_obj = generateExisting(state_obj, mode);
		
		if(mode == 1){ // Members
			migrantGrps(mems_data[2][1]);
		}
		if(mode == 2){ // Attendance
			load_attendance();
		}
	});
	$(state_obj.sel_state[0][0][5][0]+' select#type-1-0-0').change(function(e){
		e.preventDefault();
		e.stopImmediatePropagation();
		
		state_obj.sel_state[0][0][1] = Number($(this).val());
		state_obj.sel_state[2] = [[[], 0], 0];
		state_obj.sel_state[0][0][5][1] = [0, 0]
		selLabel_state(state_obj);
		state_obj = getGrp_byType(state_obj);
		state_obj = generateExisting(state_obj, mode);
		
		if(mode == 1){ // Members
			migrantGrps(mems_data[2][1]);
		}
		if(mode == 2){ // Attendance
			load_attendance();
		}
	});
	
	// Works only for Foreign: Subscribed/Unsubscribed/All
	$(state_obj.sel_state[0][0][5][0]+' select#type-1-1-0').change(function(e){
		e.preventDefault();
		e.stopImmediatePropagation();
		
		// console.log(mode)
		state_obj.sel_state[0][2][0] = 0; // Selected label
		state_obj.sel_state[0][3][0] = 0; // Selected Grp
		state_obj.sel_state[0][0][2] = Number($(this).val()); // Subscribed Status: 1 'Subscribed'; 2 'Unsubscribed'; 0 'Both'
		state_obj.sel_state[2] = [[[], 0], 0];
		state_obj.sel_state[0][0][5][1] = [0, 0]
		selLabel_state(state_obj);

		state_obj = getGrp_byType(state_obj);
		state_obj = generateExisting(state_obj, mode);
		
		if(mode == 1){ // Members
			migrantGrps(mems_data[2][1]);
		}
		if(mode == 2){ // Attendance
			load_attendance();
		}
	});

	$(state_obj.sel_state[0][0][5][0]+' select#label').change(function(e){
		e.preventDefault();
		e.stopImmediatePropagation();

		state_obj.sel_state[0][2][1] = Number($(this).val());
		state_obj.sel_state[0][0][5][1] = [1, 0];
		selLabel_state(state_obj);

		if(mode >= 1){
			generateCorr_groupStruct(state_obj, mode);
			migrantGrps(mode);
		
			if(mode == 1){ // Members
				migrantGrps(mems_data[2][1]);
			}
			if(mode == 2){ // Attendance
				load_attendance();
			}
		}else{
			dispBy_existing(state_obj, [state_obj.sel_state[0][0][5][0], ' div.group-body ul#grp-info-1']);
		}
	});

	$(state_obj.sel_state[0][0][5][0]+' select#grps').change(function(e){
		e.preventDefault();
		e.stopImmediatePropagation();
		
		state_obj.sel_state[0][3][1] = Number($(this).val());
		for(let i=0; i<state_obj.existing[state_obj.sel_state[0][2][0]][0][0][1].grp_arr.length; i++){
			if(state_obj.existing[state_obj.sel_state[0][2][0]][0][0][1].grp_arr[i][3] == state_obj.sel_state[0][3][1]){
				state_obj.sel_state[0][3][0] = i;
			}
		}

		if(mode >= 1){
			generateCorr_groupStruct(state_obj, mode);
		
			if(mode == 2){ // Attendance
				load_attendance();
			}
		}else{
			dispBy_existing(state_obj, [state_obj.sel_state[0][0][5][0], ' div.group-body ul#grp-info-1']);
		}
	});

	return state_obj;
}

const selLabel_state = (state_obj) => {
	let index = [0, 0];
	if(state_obj.existing.length > 0){
		if(state_obj.sel_state[0][0][5][1][0] == 1){
			for(let i=0; i<state_obj.existing.length; i++){
				let grp_num = (state_obj.sel_state[0][0][0] == 1 && state_obj.existing[i][0][0][0][0][0][0] == 2) ? state_obj.existing[i][0][0][0][0][0][1] : state_obj.existing[i][0][1];
				if(grp_num == state_obj.sel_state[0][2][1]){
					index[0] = i;
				}
			}
		}else{
			let i_0_data = state_obj.existing[index[0]]; // Data at index 0
			let grp_num = (state_obj.sel_state[0][0][0] == 1 && i_0_data[0][0][0][0][0][0] == 2) ? i_0_data[0][0][0][0][0][1] : i_0_data[0][1];
			state_obj.sel_state[0][2] = [index[0], grp_num];
		}
		state_obj.sel_state[0][2][0] = index[0];
		state_obj.sel_state[2] = state_obj.existing[index[0]]; // Check against status 'of foreign' to get only subscribed 
		

		if(state_obj.sel_state[0][0][5][1][1] == 0){
			state_obj.sel_state[0][3] = [index[1], state_obj.sel_state[2][0][0][1].grp_arr[0][3]]; // Selected grp 0th index
		}
	}
}

const getGrp_byType = (state_obj) => {
	state_obj.existing = [];
	
		// console.log(state_obj.entire_data)
	state_obj.sel_state[1] = state_obj.entire_data[0][0][0][0]; // First data (Main/Home Grp)
	if(state_obj.sel_state[0][0][0] == 0){ // Get on Home
		for(let i=1; i<state_obj.entire_data[0][0][0].length; i++){ // Skip index 0 because it's main/mother grp
			if(state_obj.entire_data[0][0][0][i][0][0][0][0][0] == 0 && state_obj.sel_state[0][0][1] == 1){ // Get on Local
				state_obj.existing.push([state_obj.entire_data[0][0][0][i], 1]); // [1] Mark this row as only Local
			}
			if(state_obj.entire_data[0][0][0][i][0][0][0][0][0] == 1 && state_obj.sel_state[0][0][1] == 2){ // Get on Mixed
				state_obj.existing.push([state_obj.entire_data[0][0][0][i], 2]); // [1] Mark this row as Mixed 'Both Local & Foreigners'
			}
			if(state_obj.entire_data[0][0][0][i][0][0][0][0][0] != 2 && state_obj.sel_state[0][0][1] == 0){ // Get on All
				state_obj.existing.push([state_obj.entire_data[0][0][0][i], 0]); // [1] Mark this row as both of the above
			}
		}
	}
	if(state_obj.sel_state[0][0][0] == 1){ // Get on Foreign
		if(state_obj.sel_state[0][0][2] == 0 || state_obj.sel_state[0][0][2] == 1){
			for(let i=1; i<state_obj.entire_data[0][0][0].length; i++){ // Skip index 0 because it's main/mother grp
				if(state_obj.entire_data[0][0][0][i][0][0][0][0][0] == 2){
					state_obj.existing.push([state_obj.entire_data[0][0][0][i], 1]); // [1] Mark this row as Foreign Subscribed-To
				}
			}
		}
		if(state_obj.sel_state[0][0][2] == 0 || state_obj.sel_state[0][0][2] == 2){
			for(let i=0; i<state_obj.entire_data[2][1].length; i++){ // All Unsubscribed
				state_obj.existing.push([state_obj.entire_data[2][1][i], 0]); // [1] Mark this row as Unsubscribed
			}
		}
	}

	selLabel_state(state_obj);

	return state_obj;
}

const generateExisting = (state_obj, mode) => {
	if(state_obj.existing.length > 0){
		state_obj = generateCorr_labelStruct(state_obj);
		(mode == 0) ? dispBy_existing(state_obj, [state_obj.sel_state[0][0][5][0], ' div.group-body ul#grp-info-1']) : generateCorr_groupStruct(state_obj, mode);
	}else{
		$(state_obj.sel_state[0][0][5][0]+' select#label, '+state_obj.sel_state[0][0][5][0]+' select#grps').empty();

		if(mode == 0){
			$(state_obj.grp_existing(2)+' div.group-body ul#grp-info-1').empty();
		}
		
		let prime_controls = state_obj.grp_existing(0)+' div#prime-controls-';
		if($(prime_controls+'1 div.block select#mode').val() == 1){
			if(mode == 2){ // Atts
				mems_options(mode, [4, 0]); // Show / Hide for Atts
			}
		}
		
		migrantGrps(mode);
	}

	return state_obj;
}

const generateCorr_labelStruct = state_obj => {
	let struct = "";
    state_obj.existing.map(arr => {
		let grp_num = (state_obj.sel_state[0][0][0] == 1 && arr[0][0][0][0][0][0] == 2) ? arr[0][0][0][0][0][1] : arr[0][1];
        struct += "<option value="+grp_num+" "+(grp_num == state_obj.sel_state[0][2][1] ? "selected" : "")+" >"+arr[0][0][1].label+"</option>";
        $(state_obj.sel_state[0][0][5][0]+' select#label').html(struct);
    });
	
    return state_obj;
}

const generateCorr_groupStruct = (state_obj, mode) => {
	let struct = "";
	if(state_obj.sel_state[0][0][0] == 1 && state_obj.sel_state[2][1] == 1 || state_obj.sel_state[0][0][0] == 0){
		state_obj.sel_state[2][0][0][1].grp_arr.map(grp => {
			struct += "<option value="+grp[3]+" "+(grp[3] == state_obj.sel_state[0][3][1] ? "selected" : "")+" >"+grp[0]+"</option>";
			$(state_obj.sel_state[0][0][5][0]+' select#grps').html(struct);
		});
		
		if(mode >= 1){
			migrantGrps(mode);
		}
	}else{
		$(state_obj.sel_state[0][0][5][0]+' select#grps').empty();
	}
}

const migrantGrps = mode => {
	let show_arrow = true;
	if(state_obj.sel_state[0][0][0] == 1){ // On type 1 'foreign'
		$(state_obj.sel_state[0][0][5][0]+' a#grp-req').css("display", "none");
		
		if(state_obj.existing.length > 0 && (state_obj.sel_state[0][0][2] == 0 && state_obj.sel_state[2][1] == 0 || state_obj.sel_state[0][0][2] == 2)){ // type-1-1-0 on All or Unsubscribed & selected is Unsubscribed
			$(state_obj.sel_state[0][0][5][0]+' a#grp-req').css("display", "inline-block");
			// console.log("We came here didn't we?..")
			mems_options(mode, [0, 4]); // Show / Hide for Mems
			show_arrow = false;
		}
		if((state_obj.sel_state[0][0][2] == 0 || state_obj.sel_state[0][0][2] == 1) && state_obj.sel_state[2][1] == 1){ // type-1-1-0 on All or Subscribed & selected Subscribed
		}
	}else{ // On type 0 'Home'
	}
	
	let prime_controls = state_obj.grp_existing(0)+' div#prime-controls-';
	
	let sel_disp_mode = $(prime_controls+'1 div.block select#mode').val();
	let curr_sel_path = (sel_disp_mode == 1) ? "Group" : "Main/Home";
	
	let show_mems = false, nth = 1;
	if((state_obj.sel_state[2][0].length > 0 && state_obj.existing.length > 0 && (state_obj.sel_state[0][0][0] == 0 && state_obj.sel_state[2][0].length > 0 || state_obj.sel_state[0][0][0] == 1 && (state_obj.sel_state[0][0][2] == 1 || (state_obj.sel_state[0][0][2] == 0 && state_obj.sel_state[2][1] == 1)))) || sel_disp_mode == 0){
		if(mode == 1){
			show_mems = true;
		}
		if(mode == 2){
			if(disp_opts[0] == 2 || disp_opts[0] == 3){
				show_mems = true;
				// nth = (disp_opts[0] == 1) ? 2 : 3;
				nth = disp_opts[0];
			}
		}
	}
	// if(state_obj.existing.length > 0 || state_obj.sel_state[2][0][0].length > 0 || disp_opts[0] == 1){
	if(state_obj.sel_state[2][0][0].length > 0 && disp_opts[0] == 1){
		prep_mems(state_obj.sel_state[2][0]);
	}
	if(mode == 1 && show_arrow){ // Mems
		mems_disp_state(disp_opts[1]);
	}
	
	if(sel_disp_mode == 1){ // 0 'Main' / 1 'Grps'
		if(mode == 1 && show_arrow){ // Mems
			mems_options(mode, [0, 2]); // Show / Hide for Mems
		}
		$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-1, '+state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-2').css("display", "none");
		$(state_obj.grp_existing(1)+' div.block:nth-child(1)').empty(); // div#mems-middle
		
		// Atts ->
		if(mode == 2){ // Atts
			if(state_obj.sel_state[0][0][0] == 1 && state_obj.sel_state[2][1] == 0){ // On Foriegn & Unsubscribed
				mems_options(mode, [4, 0]); // Show / Hide for Atts
			}else{ // On local
				if(disp_opts[0] == 0){ // Not showing mems
					if(!show_mems && state_obj.existing.length == 0){
						mems_options(mode, [4, 0]); // Show / Hide for Atts
					}
					if(state_obj.existing.length > 0){
						mems_options(mode, [3, 0]); // Show / Hide for Atts
					}
				}
			}
		}
		// ->->

		let page_req = (mode >= 1) ? true : false, conditions = [false, false];
		conditions[0] = (state_obj.sel_state[0][0][0] == 0 && (state_obj.sel_state[0][0][1] == 2 || state_obj.sel_state[0][0][1] == 0) && page_req) ? true : false;
		conditions[1] = (state_obj.sel_state[0][0][0] == 1 && (state_obj.sel_state[0][0][2] == 1 || state_obj.sel_state[0][0][2] == 0) && page_req) ? true : false;

		// console.log(state_obj.sel_state[2][0]);
		if((conditions[0] || conditions[1]) && state_obj.sel_state[2][0][0].length > 0){ // Mixed / Foreign
			let sel_grp = state_obj.sel_state[2][0];
			
			$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-1').empty();
			if(mems_data[2][1] == 2 && state_obj.existing.length > 0){ // Att
				let struct = "";
				struct += "<option>All</option>";
				struct += "<option selected>Local/Home</option>";
				state_obj.entire_data[3][1].map((home_path, i) => {
					struct += "<option value="+i+">"+home_path[0][0][2]+"</option>";
				});
				$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-1').html(struct);
				$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-1').val(state_obj.sel_state[0][0][3][1][0][0]);
			}
			
			if(state_obj.sel_state[0][0][0] == 0){ // Home
				if(((sel_grp[0][0][0][0][0] == 1 && state_obj.sel_state[0][0][1] == 0) || state_obj.sel_state[0][0][1] == 2) && !$(prime_controls+'3 div#mems div#arrow').hasClass('enter')){
					$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-1').css("display", "inline-block"); // Only display on these conditions.

					state_obj.sel_state[0][0][3][0] = 0;
				}
			}else{ // Foriegn
				if(state_obj.sel_state[0][0][2] == 1 && mems_data[2][1] == 2){
					$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-2').css("display", "inline-block"); // Only display on these conditions.
	
					state_obj.sel_state[0][0][3][0] = 1;
				}
			}
			
			curr_sel_path += ": ";
			if(state_obj.sel_state[0][0][0] == 1){
				curr_sel_path += "Foreign -> ";
				
				if(state_obj.sel_state[0][0][2] == 1 || (state_obj.sel_state[0][0][2] == 0 && state_obj.sel_state[2][1] == 1)){
					curr_sel_path += "Subscribed -> ";
				}
			}else{
				curr_sel_path += "Home -> ";
			}
			curr_sel_path += state_obj.sel_state[2][0][0][1].label+" -> ";
			curr_sel_path += state_obj.sel_state[2][0][0][1].grp_arr[state_obj.sel_state[0][3][0]][0];
			// curr_sel_path += (state_obj.sel_state[0][0][0] == 0) ? " -> " : "";
			/* if(state_obj.sel_state[0][0][0] == 0 && state_obj.sel_state[0][0][1] == 2 || state_obj.sel_state[0][0][1] == 0 && state_obj.sel_state[1][1] == 2){ // Grp - Home
				curr_sel_path += " [<em>";
				curr_sel_path += (state_obj.sel_state[0][0][3][0] >= 0) ? state_obj.entire_data[3][1][$(path+' select#comm-grps-view').val()][0][0][2] : state_obj.sel_state[0][0][3][0];
			}
			curr_sel_path += " Members</em>]"; */
			state_obj.sel_state[0][0][4] = curr_sel_path;

			prep_mems(sel_grp);
			
			$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-1').change(function(e){
				// e.preventDefault();
				e.stopImmediatePropagation();
				
				state_obj.sel_state[0][0][3][1][0] = [$(this).val(), true, []];
				state_obj.sel_state[0][0][3][1][0][2] = levels[3][1]; // On Home
				
				if(state_obj.sel_state[0][0][3][1][0][0] >= 0){ // Selected Grp
					state_obj.sel_state[0][0][3][1][0][0] = Number(state_obj.sel_state[0][0][3][1][0][0]); // Make it int
					state_obj.sel_state[0][0][3][1][0][2] = state_obj.entire_data[3][1][state_obj.sel_state[0][0][3][1][0][0]][0][1];
					state_obj.sel_state[0][0][3][1][0][1] = false; // Don't assign path
				}else{
				}
				
				if(mode == 2){ // Attendance
					// load_attendance();
					att_list_disp();
				}else{
					// console.log(state_obj.sel_state[0][0][3])
					migrantGrps(mode);
				}
			});
			$(state_obj.sel_state[0][0][5][0]+' div#comm-grps select#view-2').change(function(e){
				// e.preventDefault();
				e.stopImmediatePropagation();
				
				state_obj.sel_state[0][0][3][1][1] = $(this).val();
				
				if(mode == 2){ // Attendance
					att_list_disp();
				}else{
					migrantGrps(mode);
				}
			});
		}else{ // Local
			// prep_mems(state_obj.sel_state[2][0]);
		}
	}else{
		if(mode == 1){ // Mems
			mems_options(mode, [0, 3]); // Show / Hide for Mems
			mems_options(mode, [0, 0]); // Show / Hide for Mems
		}
		state_obj.sel_state[0][0][4] = curr_sel_path;

		state_obj.sel_mems[0] = mems_data[0][0];
		state_obj.sel_mems[1] = state_obj.sel_state[1][0][0];
	}

	if(show_mems){
		let mems_sel_state = 0; // Selected/Unselected/All
		disp_mems_profile(state_obj.sel_mems, [disp_opts[1], mems_sel_state, ["", true]], $(state_obj.grp_existing(1)+' div.block:nth-child('+nth+')'));
	}

	// Display by selected, non-selected or both
	$(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state:nth-child(3) span:nth-child(2) select').change(function(event){
		event.preventDefault();
		event.stopImmediatePropagation();
			
		prep_mems(state_obj.sel_state[2][0]);
		let collect = [];
		if($(this).val() == 1){
			// state_obj.sel_mems[1].filter(each_mem => mems_data[1].includes(each_mem));
			for(let i=0; i<state_obj.sel_mems[1].length; i++){
				if(mems_data[1].includes(state_obj.sel_mems[1][i])){
					collect[collect.length] = state_obj.sel_mems[1][i];
				}
			}
			state_obj.sel_mems[1] = collect;
		}
		if($(this).val() == 2){
			// state_obj.sel_mems[1].filter(each_mem => !mems_data[1].includes(each_mem));
			for(let i=0; i<state_obj.sel_mems[1].length; i++){
				if(!mems_data[1].includes(state_obj.sel_mems[1][i])){
					collect[collect.length] = state_obj.sel_mems[1][i];
				}
			}
			state_obj.sel_mems[1] = collect;
		}
		
		nth = disp_opts[0];
		if(nth == 3){
			composeAtt_sheets(att_opts[2][1]);
		}else{
			disp_mems_profile(state_obj.sel_mems, [disp_opts[1], 0, ["", true]], $(state_obj.grp_existing(1)+' div.block:nth-child('+nth+')'));
		}
	});
}

const disp_mems_profile = (sel_mems, other, elem) => {
	let memsData_struct = get_mems_data(sel_mems[0], sel_mems[1]);
	// console.log(disp_opts[1]);
	let html_data = compose_mem_profiles([0, memsData_struct.length], memsData_struct, other[0], other[1], other[2]);
	elem.css('display', 'block').empty().html(html_data);
	elem.animate( {height: elem.find('ul#wrap-list').height()+'px'}, '200' );
						
	elem.find("ul li").each(function(){
		data_progress_processor($(this).find('div.profile-pic div.data-progress-bar'));
	});
	
	select_mems();
}

// Works only for Groups page..
const dispBy_existing = (state_obj, elem) => {
    let sel_grp_data=state_obj.sel_state[2][0][0], struct="";
    generateCorr_groupStruct(state_obj, elem[0]);
    
    let grp_info = sel_grp_data[0], status = $(elem[0]+' select#type-1-1-0').val();
	let home_extra_data = [[0, 0], [0, 0]], grp = sel_grp_data[1].grp_arr.filter(grp => grp[3] == state_obj.sel_state[0][3][1])[0];
    struct = "";
    struct += "<li>"+sel_grp_data[1].label.toUpperCase()+" LABEL</li>";
    struct += "<li>Created By: <strong>[ ";
		let sel_label_info = [[], []];
		// sel_label_info[0] = (state_obj.sel_state[0][0][0] == 1 && (state_obj.sel_state[0][0][2] == 2 || (state_obj.sel_state[0][0][2] == 0 && state_obj.sel_state[2][1] == 0))) ? state_obj.entire_data[2][0] : state_obj.entire_data[0][1];
		console.log("----------------------------")
		if(state_obj.sel_state[0][0][0] == 1){
			if(state_obj.sel_state[0][0][2] == 2 || (state_obj.sel_state[0][0][2] == 0 && state_obj.sel_state[2][1] == 0)){
				sel_label_info[0] = state_obj.entire_data[2][0];
			}else{
				sel_label_info[0] = state_obj.entire_data[0][1];
			}
		}else{
			sel_label_info[0] = state_obj.entire_data[0][1];
		}
		// console.log(state_obj.entire_data)
		// console.log(state_obj.sel_state[0][2])
		// console.log(state_obj.entire_data[0][2])
		// console.log("each_grp")
		sel_label_info[0].map(each_grp => {
			if(each_grp[2].includes(state_obj.sel_state[0][2][1])){
				if(state_obj.sel_state[0][0][0] == 1 && !arr_equal(each_grp[0][1], state_obj.entire_data[0][2])){ // Curr Home/Main did not create
					sel_label_info[1] = each_grp;
				}
				if(state_obj.sel_state[0][0][0] == 0){
					sel_label_info[1] = each_grp;
				}
			}
		})
		// console.log(sel_label_info[1])
		if(sel_label_info[0].length > 0){
			struct += (state_obj.sel_state[0][0][0] == 1) ? sel_label_info[1][0][0][2] : "Home";
		}
		struct += " ]</strong> On ";
		if(sel_label_info[0].length > 0){
			struct += sel_label_info[1][1][0][1]+" <em>("+sel_label_info[1][1][1][0].name[0]+")</em>";
		}
	struct += "</li>";
    struct += "<li>Active State: "+(sel_grp_data[1].controls[0] == 1 ? "On" : "Off")+"</li>";
    struct += "<li>";
		struct += "<span>"+(grp_info[0][0][0] == 0 ? "For Local/Host Members Only" : "Allow Foreign/Guests Communities")+".</span>";
        struct += "<span>Member Presence in Multiple Sections "+(sel_grp_data[1].controls[1] == 1 ? "Not Allowed" : "Allowed")+".</span>";
	struct += "</li>";
	if(state_obj.sel_state[0][0][0] == 0){
		struct += "<li>";
			struct += "<div>Community Memberships: "+grp_info[1][0].length;
				struct += "<ul>";
					grp_info[1][0].map((mig_grp, i) => {
						struct += "<li id="+i+"> -> ";
							let memship_num = [0, 0];
							state_obj.entire_data[1].map(info => {
								if(arr_equal(info[0][0][1], mig_grp[0])){ // On Grp Path
									struct += info[0][0][0][2];
									memship_num[0] = info[1][0][0]; // Overall Grp Num
									home_extra_data[1][0] += memship_num[0];
									info[1][0][1].map(each_grp => {
										if(each_grp[0] == state_obj.sel_state[0][3][1]){
											memship_num[1] = each_grp[1];
											home_extra_data[1][1] += memship_num[1];
										}
									});
								}
							});
							struct += " [<strong>"+memship_num[0]+"</strong> <=> "+memship_num[1];
							struct += " Member";
							struct += memship_num[1] > 1 ? "s" : "";
							struct += "] <a href='#' id="+i+" class='community-actions-1 incorrect'>&#x2715;</a>";
						struct += "</li>";
					});
				struct += "</ul>";
			struct += "</div>";
			struct += "<div>Community Requests: "+grp_info[1][1].length;
				struct += "<ul>";
					grp_info[1][1].map((applicant, i) => {
						state_obj.entire_data[1].map(info => {
							if(arr_equal(info[0][0][1], applicant)){ // On Grp Path
								struct += "<li id="+i+"> -> "+info[0][0][0][2]+" <a href='#' class='community-actions-2 correct'>&#x2714;</a><a href='#' class='community-actions-3 incorrect'>&#x2715;</a></li>";
							}
						});
					});
				struct += "</ul>";
			struct += "</div>";
		struct += "</li>";
	}

	sel_grp_data[1].grp_arr.map(grp => {
		if(grp[3] == state_obj.sel_state[0][3][1]){
			home_extra_data[0][1] += grp[1].length;
		}
		home_extra_data[0][0] += grp[1].length;
	});
	struct += "<li>";
		struct += "<div><span>Member Presence:</span>";
			struct += "<span>Local/Host: [<strong>"+home_extra_data[0][0]+"</strong> <=> "+home_extra_data[0][1]+"]</span>";
			struct += "<span>Foreign/Guest: [<strong>"+home_extra_data[1][0]+"</strong> <=> "+home_extra_data[1][1]+"]</span>";
			struct += "<span>Total: [<strong>"+(home_extra_data[0][0]+home_extra_data[1][0])+"</strong> <=> "+(home_extra_data[0][1]+home_extra_data[1][1])+"]</span>";
		struct += "</div>";
	struct += "</li>";
	
	if(state_obj.sel_state[0][0][0] == 0){
		struct += "<li><a class='change-grp' href='#'>Change</a></li>";
	}

	if(state_obj.sel_state[0][0][0] == 1 && state_obj.sel_state[2][1] == 1 || state_obj.sel_state[0][0][0] == 0){
		struct += "<li>"+grp[0].toUpperCase()+" SECTION</li>";
		struct += "<li>Active State: "+(grp[2] == 1 ? "On" : "Off")+"</li>";
	}
    $(state_obj.grp_existing(2)+elem[1]).html(struct);
	
	$(state_obj.grp_existing(2)+' div.group-body ul#grp-info-1 li a.community-actions-2').click(function(e){
		// e.preventDefault();
		e.stopImmediatePropagation();
		
		let req_path = state_obj.sel_state[2][0][0][0][1][1][$(this).closest('li').attr('id')];
		group_processor([[req_path, state_obj.sel_state[0][2][1]], [1, 3]], "grp-1");
	});
	
	$(state_obj.grp_existing(2)+' div.group-body ul#grp-info-1 li a.community-actions-1').click(function(e){
		// e.preventDefault();
		e.stopImmediatePropagation();
		
		group_processor([[grp_info[1][0][$(this).attr('id')][0][1], state_obj.sel_state[0][2][1]], [2, 3]], "grp-1");
	});

    $(state_obj.grp_existing(2)+elem[1]+' li a.change-grp').click(function(e){
        // e.preventDefault();
        e.stopImmediatePropagation();

        $(state_obj.grp_new()+' input#grp-label').val(sel_grp_data[1].label);
        $(state_obj.grp_new()+' div#new-grp-controls label#grp-label-state select').val(sel_grp_data[1].controls[0]); // State: 0'Off', 1'On'
        $(state_obj.grp_new()+' div#new-grp-controls label#grp-label-strict select').val(sel_grp_data[1].controls[1]).attr('disabled', true); // Strict: 0'No', 1'Yes'
        $(state_obj.grp_new()+' div#new-grp-controls label#grp-label-foreigners select').val(sel_grp_data[1].controls[2]).attr('disabled', true); // Foreign Communities: 0'Not allowed', 1'Allowed'

        $(state_obj.grp_new()+' input.new-grp-btn').val('Change Now');
        
        state_obj.new = sel_grp_data[1];
		generate_grps_struct(state_obj.new, state_obj.grp_new());
        state_obj.new = save_progress(state_obj.new, state_obj.grp_new()); // Label & Controls
        state_obj.new = save_progress(state_obj.new, state_obj.grp_new(), 1); // Grps
        
		reset_tab(page_elem_selectors().page+' div#groups', [[[1, "Existing"], [2, "Change"]], 1]);
    });
}

const save_progress = (grps, elem, type=0) => {
    if(type == 2){ // Remove
        grps.sel_grps = [];
        $(elem+' ul#generate-grps li').each(function(){
            if($(this).find('input[type=checkbox]').prop('checked')){
                grps.sel_grps.push(grps.grp_arr[$(this).index()][3]);
            }
        });
        grps.grp_arr = grps.grp_arr.filter(grp => !grps.sel_grps.includes(grp[3]));
        grps.sel_grps = [];

        if(grps.grp_arr.length == 0){
            newDisp_default(grps, elem); // Set to default display
        }else{
            generate_grps_struct(grps, elem);
        }
    }else if(type == 1){
		// console.log($(elem+' ul#generate-grps li').html())
        $(elem+' ul#generate-grps li').each(function(){
            let grp = grps.grp_arr[$(this).index()], grp_state = $(this).find('select').val();
            $(this).find('select option:eq('+grp_state+')').prop('selected', true);
            grp[2] = grp_state;
            if($(this).find('input[type=text]').val() != ""){
				grp[0] = $(this).find('input[type=text]').val();
            }
            grps.grp_arr[$(this).index()] = grp;
        });
		generate_grps_struct(grps, elem);
    }else{
        grps.label = $(elem+' input#grp-label').val();
        if(grps.label == ""){
            grps.label = "New Label";
            $(elem+' input#grp-label').attr('placeholder', grps.label);
        }
        grps.controls[0] = $(elem+' div#new-grp-controls label#grp-label-state select').val(); // State: 0'Off', 1'On'
        grps.controls[1] = $(elem+' div#new-grp-controls label#grp-label-strict select').val(); // Strict: 0'No', 1'Yes'
        grps.controls[2] = $(elem+' div#new-grp-controls label#grp-label-foreigners select').val(); // Foreign Communities: 0'Not allowed', 1'Allowed'
    }
    grps.sel_grps = [];

    return grps;
}

const generate_grps_struct = (grps, elem) => { // New & Change Grps
    const grp_struct = grps.grp_arr.map((grp) => {
        let struct = "";
        struct += "<li><input type='checkbox' /><input type='text' placeholder='"+grp[0]+"' />";
            struct += "<select>";
                struct += "<option value=1 "+(grp[2] == 1 ? "selected" : "")+" >On</option>";
                struct += "<option value=0 "+(grp[2] == 0 ? "selected" : "")+" >Off</option>";
            struct += "</select>";
        struct += "</li>";

        return struct;
    });

    $(elem+' ul#generate-grps').html(grp_struct);
    if(grps.grp_arr.length > 0){
        $(elem+' div#progress-btn a#save-grp-progress, '+elem+' input.new-grp-btn').css("display", "inline-block");
    }else{
        $(elem+' div#progress-btn a#save-grp-progress, '+elem+' input.new-grp-btn').css("display", "none");
    }

    $(elem+' ul#generate-grps li input[type=checkbox]').change(function(){ // Hide/Show Remove btn
        if($(this).prop('checked')){
            grps.sel_grps.push($(this).closest('li').index());
        }else{
            grps.sel_grps = grps.sel_grps.filter(grp => grp !== $(this).closest('li').index());
        }

        $(elem+' div a#clear-sel-grps').css("display", "none")
        if(grps.sel_grps.length > 0){
            $(elem+' div a#clear-sel-grps').css("display", "block")
        }
    });

    // return grps;
}
// ->->->->->->->->->->->->->->->
// ->->->->->->->->->->->->->->->


const processReq_queue = (page, type=0, state=[0, [], 1]) => {
	if(state[2] == 1){
		if(state[1].length == 0 && req_queue[1].length > 0){
			if(req_queue[1][state[0]][1] == page){
				state[1] = [...req_queue[1][state[0]][0]]
				if(type == 1){
					req_queue[1].splice(state[0], 1);
				}

				state[2] = 0;
			}else{
				state[0] += 1;
			}

			if(state[0] >= req_queue[1].length){
				state[2] = 0;
			}
		}else{
			if(req_queue[1].length > 0 && type == 1){
				req_queue[1].splice(state[0], 1);
			}
			
			state[2] = 0;
		}

		return processReq_queue(page, type, state);
	}else{
		return state[1];
	}
}

const prep_mems = sel_grp =>{
	let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
	let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

	state_obj.sel_mems = [[], []];
	if(state_obj.sel_state[0][0][3][1][0][0] >= 0){ // Selected Grp
		sel_grp[0][0][1][0].map(community => {
			if(arr_equal(community[0][1], state_obj.entire_data[3][1][state_obj.sel_state[0][0][3][1][0][0]][0][1])){
				state_obj.entire_data[3][1][state_obj.sel_state[0][0][3][1][0][0]][1][0][1].grp_arr.map(grp => {
					if(grp[3] == state_obj.sel_state[0][3][1]){
						state_obj.sel_mems[1] = grp[1];
					}
				});
			}
		});
		state_obj.sel_mems[0] = state_obj.entire_data[3][0];
	}else{
		if(state_obj.sel_state[0][0][3][1][0][0] == "All"){ // All 'Home or Foreign/Migrant Grps'
			state_obj.entire_data[3][0].map(mem_data => state_obj.sel_mems[0].push(mem_data));
			sel_grp[0][0][1][0].map(community => {
				state_obj.entire_data[3][1].map(migrant_grp => {
					if(arr_equal(community[0][1], migrant_grp[0][1])){
						migrant_grp[1][0][1].grp_arr.map(grp => {
							if(grp[3] == state_obj.sel_state[0][3][1]){
								grp[1].map(mem_id => state_obj.sel_mems[1].push(parseInt(mem_id)));
							}
						});
					}
				});
			});

			mems_data[0][0].map(mem_data => state_obj.sel_mems[0].push(mem_data));
			sel_grp[0][1].grp_arr[state_obj.sel_state[0][3][0]][1].map(mem_id => state_obj.sel_mems[1].push(parseInt(mem_id))); // Sel Grp
		}else{ // Local 'Home Grp'
			state_obj.sel_mems[0] = mems_data[0][0];
			
						// console.log(mems_data[0][0])
			if(selDisp_mode == 1){
				state_obj.sel_mems[1] = sel_grp[0][1].grp_arr[state_obj.sel_state[0][3][0]][1];
			}else{
				state_obj.sel_mems[0].map(mem_data => state_obj.sel_mems[1].push(parseInt(mem_data[0].id)));
			}
		}
	}
	process_count();
}

const rearrangeInt_arr = (int_arr, type=true, n=[[0, 1], []]) => {
	
	if(int_arr.length == 1){
		n[1][n[1].length] = int_arr[0];
		int_arr = [];
	}

	if(int_arr.length > 0){
		if(type){ // Ascend
			if(int_arr[n[0][0]] < int_arr[n[0][1]]){
				n[0][1] += 1;
			}else{
				n[0][0] = n[0][1];
				n[0][1] = n[0][0]+1;
			}
		}else{ // Descend
			if(int_arr[n[0][0]] > int_arr[n[0][1]]){
				n[0][1] += 1;
			}else{
				n[0][0] = n[0][1];
				n[0][1] = n[0][0]+1;
			}
		}

		if(n[0][1] == int_arr.length){
			n[1][n[1].length] = int_arr[n[0][0]];
			int_arr.splice(n[0][0], 1);
			// console.log("---------");

			n[0][0] = 0;
			n[0][1] = n[0][0]+1;
		}

		return rearrangeInt_arr(int_arr, type, n);
	}else{
		return n[1];
	}
}


const reset_tab = (elem, tabs_defin) => {
	$(elem+' .universal-tabs-head a').removeClass('selected');
	$(elem+' .universal-tabs-head a:nth-child('+tabs_defin[0][tabs_defin[1]][0]+')').addClass('selected');
	tabs_defin[0].map(tab_index => {
		if(tab_index[1] != ""){
			$(elem+' .universal-tabs-head a:nth-child('+tab_index[0]+')').text(tab_index[1])
		}
	});

	$(elem+" .universal-tabs-container .universal-tabs-body .universal-tabs-body-frame").css("display", "none");
	$(elem+" .universal-tabs-container .universal-tabs-body .universal-tabs-body-frame:nth-child("+tabs_defin[0][tabs_defin[1]][0]+")").css("display", "block");
}


// const clone = arr_data => JSON.parse(JSON.stringify(arr_data)); // Deep Copy
const clone = arr_data => arr_data.map(each_data => Array.isArray(each_data) ? clone(each_data) : each_data); // Deep Copy