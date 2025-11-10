

let att_send_opts = [[0, [0, 0]], "", [[], -1], "", 0, 1, [0, 0, 0]]; // [0][Main/Grp, [Label, Grp]], Date, Session/Column, Subject, Type 'save/tmp', Track, createforall['all mains/homes', 'grps', 'sections']
let sel_att = [[0, 0], []]; // [0]: [0] count, [1] 0/1 selection in progress; [1] Sel Atts
let att_opts = [[[], []], att_send_opts, sel_att]; //
// const disp_state_att = [0, 0];

$(function(){
    // ATTENDANCE
	if(curr_page("page_3")){
		let additional_pages = "<div class='block mems-list' style='display: none;'></div><div class='block mems-list' style='display: none;'></div>"; // Append extra pages both for New & View Atts
		$(page_elem_selectors().page+' div#mems-middle').append(additional_pages);

		let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';

		/* function changeItem(array, index, newValue) {
			return [
			  ...array.slice(0, index),
			  newValue,
			  ...array.slice(index + 1)
			];
		  }
		  const numbers = [1, 2, 3, 4, 5];
		//   const updatedNumbers = changeItem(numbers, 1, 'new value');
		  const updatedNumbers = numbers.with(1, 'new value'); 
		  console.log(numbers);                    // [1, 2, 3, 4, 5]
		  console.log(updatedNumbers);             // [1, 'new value', 3, 4, 5]
		  console.log(numbers === updatedNumbers); // false */

		
		// let natives = 0;
		disp_opts[2][0] = 0;
		mems_data[2] = [false, 2]; // Do not display, just load.
		if(disp_opts[2][0] == 0){
			disp_opts[2][0] = 1;
		}
		mems_processor([[[0, 0, 0], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "mems");
		
		load_attendance();

		$(prime_controls+'1 div.block:nth-child(2)').css("display", "block");
		$(prime_controls+'3 div.block').css("display", "none");
		mems_options(mems_data[2][1], [1, 0]); // Show / Hide for Atts

		$(prime_controls+'1 div.block:nth-child(2) span select#mode').change(function(event){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			setAtt_default($(this));
		});
		
		$(prime_controls+'3 div#atts.block.disp-opts div#set-1 a#att-new').click(function(){
			let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

			$(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').attr("disabled", false);
			
			$(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "inline-block");
			if(state_obj.sel_state[0][0][0] == 1 || state_obj.sel_state[0][0][1] == 1 || selDisp_mode == 0){ // Was created for you. In the Foreign, Subscribed
				$(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "none");
			}
			$(prime_controls+'3 div#atts.block.disp-opts div#set-3 a#att-sheet, '+prime_controls+'3 div#atts.block.disp-opts div#set-3 span#att-prev-next').css("display", "none");
			
			mems_options(mems_data[2][1], [1, 1]); //

			defaultAtt_page(3);
			defaultAtt_page(2);
			defaultAtt_page();

			process_count();
        
			let get_date = new Date(), month = get_date.getMonth()+1, d_date = get_date.getDate();
			month = (month.toString().length == 1) ? "0"+month : month;
			d_date = (d_date.toString().length == 1) ? "0"+d_date : d_date;
			let date_now = get_date.getFullYear()+"-"+month+"-"+d_date;

			disp_opts[0] = 2;
			state_obj.sel_state[0][0][5][1] = [1, 1];
			migrantGrps(mems_data[2][1]);
			$(this).closest('div#atts').find('div#set-3 p#att-path').empty().text(state_obj.sel_state[0][0][4]);
			$(this).closest('div#atts').find('div#set-3 p#att-date-desc').empty().text("Date: "+date_str(date_now)+"; Session: "+Number(getSess_col(date_now)[2][1][0]+1));
			$(this).closest('div#atts').find('div#set-3 p#att-mode').empty().text("NEW");
		});
		
		$(prime_controls+'3 div#atts.block.disp-opts div#set-3 span#att-prev-next a').click(function(){
			let att_data = getSess_col(att_opts[1][1], att_opts[1][2][1]);
			let i = $(this).closest('span.nxt-prev-container').index();
			
			$(prime_controls+'1 div.block:nth-child(2) select:nth-child(2)').val(0);
			
			if(i == 0){ // Prev
				att_data[2][1][0] += 1;
			}else{ // Next
				att_data[2][1][0] -= 1;
			}
			let sel_prev_nxt = prev_next(att_data, $(this).closest('span#att-prev-next'), i);
			// console.log(sel_prev_nxt);
			att_data = getSess_col(sel_prev_nxt[0][0][0], sel_prev_nxt[1][2][1]);
			// console.log(att_data);
			openAtt_Page(att_data[1][0][0], att_data);
			process_count(att_data);

			return false;
		});
		$(prime_controls+'3 div#atts.block.disp-opts div#set-2 a#att-done').click(function(){
			defaultAtt_page(4);
		});
		
		
		$(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a').click(function(event){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			let on = 1;
			if($(this).hasClass('selected')){
				$(this).removeClass('selected').html('&#x2715;');
				on = 0;
			}else{
				$(this).addClass('selected').html('&#x2713;');
			}

			let index = ($(this).attr('id') == "create-4-all-1" || $(this).attr('id') == "create-4-all-2") ? 6 : 5; // 5'Track' / 6'Create4All'
			if(index == 5){
				att_opts[1][index] = on;
			}else{
				let c_4_all_check = ($(this).attr('id') == "create-4-all-1") ? 1 : 2;
				att_opts[1][index][c_4_all_check] = on;
			}
			
			// console.log(index)
			if(index == 5){ // Track
				if(mems_data[1].length > 0){
					att_opts[1][4] = 0; // Tmp
					// att_opts[1][5] = 0; // Track

					defaultAtt_page();
					
					let desc_data = [[[mems_data[1], att_opts[1], state_obj.sel_state[0][0]], []], 1];
					att_processReq_traffic([[desc_data, 1], "att-1"], 1); // Manage Att Request traffic
				}
			}
			
			return false;
		});
		
		$(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').blur(function(event){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			if($(this).val() != ""){
				att_opts[1][3] = $(this).val(); // Subject
				// att_opts[1][4] = 0; // Tmp
				// att_opts[1][5] = 0; // Track

				if(mems_data[1].length > 0){
					att_opts[1][4] = 0; // Tmp
					defaultAtt_page();
					
					let desc_data = [[[mems_data[1], att_opts[1], state_obj.sel_state[0][0]], []], 1];
					att_processReq_traffic([[desc_data, 1], "att-1"], 1); // Manage Att Request traffic
				}
			}
		});
		
		// PLACE A LOADER HERE SINCE PHP TAKES TIME TO PROCESS
		$(prime_controls+'3 div#atts.block.disp-opts div#set-3 a#att-save').click(function(event){
			event.preventDefault();
			event.stopImmediatePropagation();
			
// let att_send_opts = [[0, [0, 0]], "", -1, "", 2, 1, 0]; // [0][Main/Grp, [Label, Grp]], Date, Column, Subject, Type 'save/tmp', Track, 0/1 'create for all' 
// WORKSHOP (Week 1), HALLELUJAH PRAIZE 1, OVERCOMERS CONFERENCE, GREATER GRACE, THE FIRST SHALL BE THE LAST AND LAST FIRST;
			if(mems_data[1].length > 0){ // 
				att_opts[1][4] = 1; // Save

				state_obj.sel_state[0][0][5][1] = [1, 1];
				migrantGrps(mems_data[2][1]);

				defaultAtt_page();
				
				// console.log("Save")
				let desc_data = [[[mems_data[1], att_opts[1], state_obj.sel_state[0][0]], []], 1];
				att_processReq_traffic([[desc_data, 1], "att-1"], 1); // Manage Att Request traffic
			}
			
			return false;
		});
    
		$(prime_controls+'3 div#atts.block.disp-opts div#set-3 a#att-sheet').click(function(event){
			event.preventDefault();
			event.stopImmediatePropagation();
			
			$(prime_controls+'1 div.block:nth-child(2) select:nth-child(2)').val(0);
			$(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').attr("disabled", false);
			$(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "none");
			$(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.4-all').css("display", "inline-block");

			disp_opts[0] = 0;
			state_obj.sel_state[0][0][5][1] = [1, 1];
			migrantGrps(mems_data[2][1]);
			
			let wrapper = $(prime_controls+'3 div#atts.block.disp-opts div#set-4');
			wrapper.find('ul').css('display', 'none');
			wrapper.find('div select#mode').val(0);
			
			let att_data = getSess_col(att_opts[1][1], att_opts[1][2][1]);
			
			att_opts[2][1] = [[[att_opts[1][1], [att_data[2][1][1]]], 1]];
			composeAtt_sheets(att_opts[2][1]);
			
			// console.log("Charley, what's up?..")
			return false;
		});
	}
});