function home_processor(action, mode){
	action = treat_empty_arrs(action, true);
	var postData = {action: JSON.stringify(action), mode};
	
	$.ajax({
		url: "../core/core/core_8.php",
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
		
		if(data.mode == "feed"){
			post_data[1][post_data[0][0]][post_data[1][post_data[0][0]].length] = data.data[0];
			// console.log(post_data[1][post_data[0][0]]);
			post_data[2] = data.data[1];
			home_opts[1][1] = 1;
			// display_feed();
			// home_opts[0] = setTimeout(keepLoading, 5000);
			keepLoading();
        }
    }
	
	function errorFn(xhr, status, strErr){
		console.log("This error happened: "+strErr);
	}
}

const keepLoading = () => {
	// clearTimeout(home_opts[0]);
    let feed = page_elem_selectors().page+' article#feed';
	if(home_opts[1][1] == 1){
		// $(feed+' ul#body').append(dummyTxt());
		let mnth_i = post_data[1][post_data[0][0]].length-1, post_struct = "<li id='"+mnth_i+"'>";
		for(let i=0; i<post_data[1][post_data[0][0]][mnth_i].length; i++){
			for(let j=0; j<post_data[1][post_data[0][0]][mnth_i][i][0].length; j++){
				let path_profile = post_data[1][post_data[0][0]][mnth_i][i][1];
				post_struct += "<section id='"+i+"'>";
					post_struct += "<div>";
					if(arr_equal(path_profile[4][0], post_data[2][1][0])){
						post_struct += "You";
						if(Array.isArray(path_profile[4][1])){
							post_struct += " | "+path_profile[3][0]+": "+path_profile[3][1];
						}
					}else{
						post_struct += path_profile[2];
						if(Array.isArray(path_profile[4][1])){
							post_struct += " | "+path_profile[3][0]+": "+path_profile[3][1];
						}
					}
					post_struct += "</div>";
					post_struct += "<div>"+post_data[1][post_data[0][0]][mnth_i][i][0][j][0][1][0]+"</div>";
					post_struct += "<div>";
						post_struct += "<span>5 Likes</span>";
						post_struct += "<span>Comments</span>";
					post_struct += "</div>";
				post_struct += "</section>";
			}
		}
		// post_struct += "</li>";
		console.log(post_data[1][post_data[0][0]][mnth_i]);
		if(post_data[1][post_data[0][0]][mnth_i].length > 0){
			$(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+')').append(post_struct);
			home_opts[1][1] = 2;
		}else{
			post_data[1][post_data[0][0]].splice(mnth_i, 1);
			home_opts[1][2] += 1;
			if(home_opts[1][2] < 3){ // Go only 5 months after no posts return
				post_data[0][2][0] = get_dateBy_mnth();
				home_processor([[0, post_data[0]], [0, 0]], "feed");
			}
		}
	}

	if(home_opts[1][1] == 2){
		let addedPost = 0;
		$(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+') li').each(function(){
			addedPost += 1;
		});
		let thisChild = $(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+') li:nth-child('+addedPost+')');
		home_opts[1][0][post_data[0][0]] += thisChild.height() + parseInt(thisChild.css('margin-bottom'), 10);
		if($(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+')').height() <= home_opts[1][0][post_data[0][0]]){
			animateHeight();
		}
	}
}
const feedLoader = (e) => {
	var elem = $(e.currentTarget);
	let scrollPosition = elem.scrollTop() + elem.outerHeight();
	let divTotalHeight = elem[0].scrollHeight 
	+ parseInt(elem.css('padding-top'), 10) 
	+ parseInt(elem.css('padding-bottom'), 10)
	+ parseInt(elem.css('border-top-width'), 10)
	+ parseInt(elem.css('border-bottom-width'), 10);
	// console.log("++++++++++++++++++++++++");
	if(scrollPosition+50 >= divTotalHeight && home_opts[1][1] == 0){
		home_opts[1][1] = 1;
		// home_opts[0] = setTimeout(keepLoading, 5000);
		post_data[0][2][0] = get_dateBy_mnth();
		home_opts[1][2] = 0;
		// console.log(post_data[0][2][0]);
	    home_processor([[0, post_data[0]], [0, 0]], "feed");
	}
}

const get_dateBy_mnth = () => {
	let split_date_1 = post_data[2][0].split(' '), split_date_2 = split_date_1[0].split('-'), yr = parseInt(split_date_2[0]), mnth = parseInt(split_date_2[1]);

	mnth -= 1;
	split_date_2[1] = (mnth.toString().length == 1) ? '0'+mnth.toString() : mnth.toString();
	if(mnth == 1){
		yr -= 1;
		mnth = 12;
		split_date_2[0] = yr.toString();
		// split_date_2[1] = mnth.toString();
		split_date_2[1] = (mnth.toString().length == 1) ? '0'+mnth.toString() : mnth.toString();
	}

	// console.log(Date(new_date));
	return split_date_2.join('-')+' '+split_date_1[1];
}

const feed_form = () => {
    let set_feed_struct = "";
	// set_feed_struct += "<div id='feed'>";
		/* set_feed_struct += "<div id='type-1' class='select-container'>";
			set_feed_struct += "<select class='small'>";
				set_feed_struct += "<option value=0>Main</option>";
				set_feed_struct += "<option value=1>Labels</option>";
			set_feed_struct += "</select>";
		set_feed_struct += "</div>"; */
		set_feed_struct += "<div id='type-2'>";
			set_feed_struct += "<div class='content' style='display: none;'>";
				set_feed_struct += "<div id='above' class='sides select-container'>ABOVE LEVELS";
					set_feed_struct += "<select class='small'>";
						set_feed_struct += "<option value=1>On</option>";
						set_feed_struct += "<option value=0>Off</option>";
					set_feed_struct += "</select>";
					set_feed_struct += "<span>";
						set_feed_struct += "<label><input type='checkbox' />All</label>";
						set_feed_struct += "<label><input type='number' class='small' min=1 value=1 /></label>";
						set_feed_struct += "<span>Levels</span>";
					set_feed_struct += "</span>";
					set_feed_struct += "<label id='grp-size'>";
						set_feed_struct += "<select class='small'>";
							set_feed_struct += "<option value=1>Related</option>";
							set_feed_struct += "<option value=0>All</option>";
						set_feed_struct += "</select>";
					set_feed_struct += " Groups</label>";
				set_feed_struct += "</div>";
				set_feed_struct += "<div id='middle' class='sides select-container'>SAME LEVEL";
					set_feed_struct += "<select class='small'>";
						set_feed_struct += "<option value=1>On</option>";
						set_feed_struct += "<option value=0>Off</option>";
					set_feed_struct += "</select>";
					set_feed_struct += "<label id='grp-size'>";
						set_feed_struct += "<select class='small'>";
							set_feed_struct += "<option value=1>Related</option>";
							set_feed_struct += "<option value=0>All</option>";
						set_feed_struct += "</select>";
					set_feed_struct += " Groups</label>";
				set_feed_struct += "</div>";
				set_feed_struct += "<div id='below' class='sides select-container'>BELOW LEVELS";
					set_feed_struct += "<select class='small'>";
						set_feed_struct += "<option value=1>On</option>";
						set_feed_struct += "<option value=0>Off</option>";
					set_feed_struct += "</select>";
					set_feed_struct += "<span>";
						set_feed_struct += "<label><input type='checkbox' />All</label>";
						set_feed_struct += "<label><input type='number' class='small' min=1 value=1 /></label>";
						set_feed_struct += "<span>Levels</span>";
					set_feed_struct += "</span>";
					set_feed_struct += "<label id='grp-size'>";
						set_feed_struct += "<select class='small'>";
							set_feed_struct += "<option value=1>Related</option>";
							set_feed_struct += "<option value=0>All</option>";
						set_feed_struct += " Groups</select>";
					set_feed_struct += "</label>";
				set_feed_struct += "</div>";
			set_feed_struct += "</div>";
			set_feed_struct += "<div class='content select-container' style='display: none;'>";
				set_feed_struct += "<select id='label-type' class='small'>";
					set_feed_struct += "<option value=0>Host</option>";
					set_feed_struct += "<option value=1>Guest</option>";
				set_feed_struct += "</select>";
				// set_feed_struct += "<div class='select-container'>";
					set_feed_struct += "<select class='medium'>";
						set_feed_struct += "<option value=0>Labels</option>";
					set_feed_struct += "</select>";
					set_feed_struct += "<select class='medium'>";
						set_feed_struct += "<option value=0>Sections</option>";
					set_feed_struct += "</select>";
				// set_feed_struct += "</div>";
			set_feed_struct += "</div>";
		set_feed_struct += "</div>";
		set_feed_struct += "<div id='type-3'>";
			set_feed_struct += "<textarea></textarea>";
			set_feed_struct += "<span>";
				set_feed_struct += "<a href='#'>Add Picture / Video</a>";
				set_feed_struct += "<a href='#' class='btn green'>Post</a>";
			set_feed_struct += "<span>";
		set_feed_struct += "</div>";
	// set_feed_struct += "</div>";

	return set_feed_struct;
}

const animateHeight = () => {
    let feed = page_elem_selectors().page+' article#feed';
	$(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+')').animate( {height: home_opts[1][0][post_data[0][0]]+'px'}, 'slow', function(){
		home_opts[1][1] = 0;
		$(this).scroll(feedLoader);
	});
}

const prep_label = () => {
	let overlay = 'div#screen-overlay-2 div#overlay-body';
	let content = overlay+' div#type-2 div.content';
	// let labels = [[[], ""], [[], ""], ""];
	let labels = [[[], ""], ""];

	const getLabel = (n=0) => {
		if(n < post_data[2][2].length){
			for(let i=1; i<post_data[2][2].length; i++){
				if(post_data[0][1][post_data[0][0]][0] == 0){ // Host
					if(post_data[2][2][i][0][0][0][0][0] == 0 || post_data[2][2][i][0][0][0][0][0] == 1){
						labels[0][0][labels[0][0].length] = [post_data[2][2][i][0][1].label, i];
					}
				}else{ // Guest
					if(post_data[2][2][i][0][0][0][0][0] == 2){
						labels[0][0][labels[0][0].length] = [post_data[2][2][i][0][1].label, i];
					}
				}
			}

			if(post_data[0][1][post_data[0][0]][0] == 0){
				if(labels[0][0].length == 0){
					post_data[0][1][post_data[0][0]][0] = 1;
					n = 0;
				}else{
					n += 1;
				}
			}else{
				n += 1;
			}

			return getLabel(n);
		}
	}
	getLabel();

	if(labels[0][0].length > 0){
		for(let i=0; i<labels[0][0].length; i++){
			labels[0][1] += "<option value="+labels[0][0][i][1]+">"+labels[0][0][i][0]+"</option>";
		}
		$(content+':nth-child(2) select:nth-child(2)').html(labels[0][1]);
		
		let sel_label = post_data[2][2][$(content+':nth-child(2) select:nth-child(2)').val()];
		for(let i=0; i<sel_label[0][1].grp_arr.length; i++){
			labels[1] += "<option value="+sel_label[0][1].grp_arr[i][3]+">"+sel_label[0][1].grp_arr[i][0]+"</option>";
		}
		$(content+':nth-child(2) select:nth-child(3)').html(labels[1]);
		
		// post_data[0][1][post_data[0][0]][1][1] = $(content+':nth-child(2) select:nth-child(2)').val();
		// post_data[0][1][post_data[0][0]][1][2] = $(content+':nth-child(2) select:nth-child(3)').val();
		post_data[0][1][post_data[0][0]][1] = ($(content+':nth-child(2) select:nth-child(1)').val() == 1) ? sel_label[0][0][0][0][0] : sel_label[1];
		post_data[0][1][post_data[0][0]][2] = $(content+':nth-child(2) select:nth-child(3)').val();
		// console.log(sel_label);

		$(content+':nth-child(2) select:nth-child(2)').change(function(e){
			e.preventDefault();
			e.stopImmediatePropagation();
			
			sel_label = post_data[2][2][$(this).val()];
			// post_data[0][1][post_data[0][0]][1] = $(this).val();
			post_data[0][1][post_data[0][0]][1] = ($(content+':nth-child(2) select:nth-child(1)').val() == 1) ? sel_label[0][0][0][0][0] : sel_label[1];
			// console.log(post_data[0][1][post_data[0][0]]);
		});
		
		$(content+':nth-child(2) select:nth-child(3)').change(function(e){
			e.preventDefault();
			e.stopImmediatePropagation();
			
			// post_data[0][1][post_data[0][0]][2] = $(this).val();
			post_data[0][1][post_data[0][0]][2] = $(content+':nth-child(2) select:nth-child(3)').val();
			// console.log(post_data[0][1][post_data[0][0]]);
		});
	}
}