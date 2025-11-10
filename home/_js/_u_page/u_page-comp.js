
	
let auth_data = [[0, 0], ["", ""]];

// let mems_disp_wrap = [0, [["1", "1"], ["1", "1", "1", "1"], ["1", "1", "1", "1"], ["1", "1", "1"], [1], ["1", "1", "1", "1", "1"], [1], [1, 1]]], this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];

$(function(){
	if(curr_page("index")){
        $("div#home div#auth-state a").click(function(){ // Sign Up/Login
            $("div#home div#auth-state a").removeClass("selected");
            $(this).addClass("selected");
            auth_data[0][0] = $(this).index();
            
            $("div#home div#auth-form div.auth-type:nth-child(1) .auth-elem").css("display", "inline-block");
            
            $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem").css("display", "none");
            $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem:nth-child("+(auth_data[0][1]+1)+")").css("display", "block");
            if(auth_data[0][0] == 1){
                $("div#home div#auth-form div.auth-type:nth-child(1) .auth-elem").css("display", "none");
                $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem").css("display", "inline-block");
            }
        });
        $("div#home div#auth-form div.auth-type:nth-child(1) .auth-elem").click(function(){ // Login: With email/number
            $("div#home div#auth-form div.auth-type:nth-child(1) .auth-elem").removeClass("selected");
            $(this).addClass("selected");
            auth_data[0][1] = $(this).index();
            
            $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem").css("display", "none");
            $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem:nth-child("+(auth_data[0][1]+1)+")").css("display", "block");
        });
        $("div#home div#auth-form input[type=button]").click(function(){
            let email = $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem:nth-child(1)").val();
            let cont = (auth_data[0][0] == 1 || auth_data[0][0] == 0 && auth_data[0][1] == 1) ? $("div#home div#auth-form div.auth-type:nth-child(2) .auth-elem:nth-child(2)").val() : "", base_data = [[email, cont], 1], proceed = 1;
            
            if(auth_data[0][0] == 0){ // In the Login
                let this_data = (auth_data[0][1] == 0) ? email : cont;
                if(this_data == ""){
                    proceed = 0;
                }
                base_data = [[this_data, auth_data[0][1]], 2];
            }else{ // In the sign up
                let entry = (email == "" || cont == "") ? true : false;
                if(email == "" && cont == "" || entry){
                    proceed = 0;
                }
            }
            
            // console.log(auth_data[0][0]);
            // VALIDATE SIGNUP:
            // When clicked a second or more, detect by the first.
            // Provide a code to be required on the next stage. To ensure the user on the signup page is same as the email.
            if(proceed == 1){
                auth_processor(base_data, "auth");
            }
        });
        
        $("div#access form input[type=password]").keyup(function(){
            let access_type = $(this).closest("form"), in_pass = access_type.find("input#pass").val(), confirm_pass = "", out_pass = "";
            
            if($(this).val() != ""){
                if(access_type.attr("id") == 1){ // Sign Up
                    if($(this).attr("id") == "confirm-pass"){
                        in_pass = access_type.find("input#pass").val();
                        confirm_pass = $(this).val();
                    }else{
                        in_pass = $(this).val();
                        confirm_pass = access_type.find("input#confirm-pass").val();
                    }
                    auth_data[1] = [in_pass, confirm_pass];
                }
                
                if(access_type.attr("id") == 0){ // Login
                    auth_data[1][auth_data[0][0]] = $(this).val();
                }
            }
        });
        
        $("div#access form input#grant-access").click(function(){
            let access_type = $(this).closest("form");
            auth_data[0][0] = access_type.attr("id");
            
                    // console.log(auth_data[0][0]);
            if(auth_data[0][0] == 1){
                if(auth_data[1][0] == auth_data[1][1] && auth_data[1][1] != ""){
                    access_type.find("input#grant-access").attr("type", "submit");
                }else{
                    // console.log("Sorry, the password does not match..");
                    access_type.find("input#grant-access").attr("type", "button");
                }
            }else{
                access_type.find("input#grant-access").attr("type", "submit");
                // console.log("Okay, so we weren't in the login....");
            }
        });
    }

    

	if(curr_page("page_0")){
		$('div#page-0 div#u-page ul#all-orgs a').click(function(){
			let top_wrapper = $(this).closest('div#org-sections');
			if(!$(this).is('.selected')){
				reset_tab('div#org-sections div#sec-2 div#org-opt-2 div#grps', [[[1, ""], [2, ""], [3, ""]], 0]);
				sel_tab_index = tab_container.find("section.universal-tabs-head a.selected").index()+1, sel_tab = tab_container.find("section.universal-tabs-body div.universal-tabs-body-frame:nth-child("+sel_tab_index+")")

				$('div#page-0 div#u-page ul#all-orgs a').removeClass('selected');
				$(this).addClass('selected');
				levels[0] = $(this).closest('li').attr('id');
				
				top_wrapper.find('div#sec-2').css("display", "inline-block");
				
				let remove = $(this).closest('li').find('input#remove').val(); // url
				let open = $(this).closest('li').find('input#open').val(); // url
				
				// sel_tab.find("div#grp-access a#action-link-1").attr("href", remove).css("display", "none");
				sel_tab.find("div#grp-access a#action-link-1").attr("href", remove);
				sel_tab.find("div#grp-access a#action-link-2").attr("href", open);
				
				$('div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div.new-change label input').change(function(event){
					event.preventDefault();
					event.stopImmediatePropagation();

					let val = ($(this).prop("checked")) ? 1 : 0, desc = (val == 1) ? 'Change' : 'New';
					$(this).val(val).closest('label').find('span').text(desc);
					
					let lvl_set_name = ["", "Add"];
					if(val == 1){
						lvl_set_name[0] = levels[1][lvl_grp_i[0]][0];
						lvl_set_name[1] = "Change";
					}
					$(this).closest('div.new-change').find('input[type=text]').val(lvl_set_name[0]).focus();
					$(this).closest('div.new-change').find('input[type=button]').val(lvl_set_name[1]);
				});
				name_change($('div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div.new-change input[type=button]'), [0, 1]);
				
				$('div#org-sections div#sec-2 div#org-opt-2 div#new-lvl label input').change(function(event){
					event.preventDefault();
					event.stopImmediatePropagation();

					let val = ($(this).prop("checked")) ? 1 : 0, desc = (val == 1) ? 'Change' : 'New';
					$(this).val(val).closest('label').find('span').text(desc);
					
					let lvl_name = ["", "Add"];
					if(val == 1){
						lvl_name[0] = levels[2][lvl_grp_i[1]][0][0];
						lvl_name[1] = "Change";
					}
					// console.log($('div#org-sections div#sec-2 div#org-opt-2 div:nth-child(1) div#all-lvls select').val());
					$(this).closest('div#new-lvl').find('input[type=text]').val(lvl_name[0]).focus();
					$(this).closest('div#new-lvl').find('input[type=button]').val(lvl_name[1]);
				});
				name_change($('div#org-sections div#sec-2 div#org-opt-2 div#lvls div#new-lvl.new-change input[type=button]'), [1, 1]);

				$('div#org-sections div#sec-2 div#org-opt-2 div#lvls-set a.remove, div#org-sections div#sec-2 div#org-opt-2 div#lvls a.remove, div#org-sections div#sec-2 div#org-opt-2 div#grps a.remove').click(function(){
					// this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
					let type = 0;
					if($(this).hasClass('lvl')){
						type = 1;
					}
					if($(this).hasClass('grp')){
						type = 2;
					}

					// u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1], disp_opts[2][0]]], [type, 2]], "orgs");
					u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [type, 2]], "orgs");

					return false;
				});

				sel_tab.find("div#new-grp label input").change(function(event){
					event.preventDefault();
					event.stopImmediatePropagation();

					let val = ($(this).prop("checked")) ? 1 : 0, desc = (val == 1) ? 'Change' : 'New';
					$(this).val(val).closest('label').find('span').text(desc);
					
					let grp_name = ["", "Add"];
					if(val == 1){
						let mother_grp = levels[2][lvl_grp_i[1]][1][lvl_grp_i[2]][0][0];
						grp_name[0] = mother_grp[1][0][0];
						grp_name[1] = "Change";
					}
					$(this).closest('div#new-grp').find('input[type=text]').val(grp_name[0]).focus();
					$(this).closest('div#new-grp').find('input[type=button]').val(grp_name[1]);
				});
				name_change(sel_tab.find("div#new-grp.new-change input[type=button]"), [2, 1]);
				
				// this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
				levels[3][1] = [1, 1, 1];
				// console.log(disp_opts[1]);
				// u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1], disp_opts[2][0]]], [0, 0]], "orgs");
				u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
			}else{
				$(this).removeClass('selected');
				top_wrapper.find('div#sec-2').css("display", "none");
				
				levels[0] = 0;
			}
			
			return false;
		});
			
		tab_container.find("section.universal-tabs-head a").click(function(){
			reset_tab('div#org-sections div#sec-2 div#org-opt-2 div#grps', [[[1, ""], [2, ""], [3, ""]], $(this).index()]);

			sel_tab_index = $(this).index()+1;
			sel_tab = $(this).closest("div#grps").find("section.universal-tabs-body div.universal-tabs-body-frame:nth-child("+sel_tab_index+")");
			mems_data[1] = [];
			
			if(sel_tab_index == 1){
				// show_grps();
				// this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
				// u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1], disp_opts[2][0]]], [0, 0]], "orgs");
				u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
			}else{
				show_grps(sel_tab_index-1);
			}

			return false;
		});
	}
});