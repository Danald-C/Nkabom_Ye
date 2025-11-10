
const auth_processor = (action, mode) => {
    action = treat_empty_arrs(action, true);
    var postData = {action: JSON.stringify(action), mode};
    
    $.ajax({
        url: "../core/core/core_3.php",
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
        
        // kwadjodanq@gmail.com
        // 0558244996
        if(data.data[1][0] == 1 || data.data[1][0] == 2){ // 2 is login here but 0 on the next page.
            // SEND THIS LINK TO THE CLIENT'S EMAIL INSTEAD
            if(data.data[1][0] == 2){
                data.data[1][0] = 0;
            }
            window.location.href = "page_0.php?p-action=1&access-key="+data.data[1][1][1]+"&on="+data.data[1][1][0]+"&access-type="+data.data[1][0];
        }
    }
    
    function errorFn(xhr, status, strErr){
        console.log("This error happened: "+strErr);
    }
}

const u_page_processor = (action, mode) => {
    action = treat_empty_arrs(action, true);
    var postData = {action: JSON.stringify(action), mode};
    
    $.ajax({
        url: "../core/core/core_2.php",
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
        if(data.mode == "curr_aState"){ // Current Access State
            // lvl_grp_access = data.data[0];
        }
        if(data.mode == "orgs"){
            levels[1] = data.data[0];
            levels[2] = data.data[1];
            levels[3] = data.data[2];
            levels[4] = data.data[4];
            mems_data[0] = data.data[3]; // [0] Main mems data, [1] Other mems data 'waiting, invite'
            disp_opts[1] = mems_data[0][2][0];
            // lvl_grp_access = data.data[3];
            // console.log(disp_opts[1]);
            
            for(let i=0; i<levels[1].length; i++){
                if(levels[1][i][2] == levels[3][1][0]){
                    lvl_grp_i[0] = i;
                }
            }
            for(let i=0; i<levels[2].length; i++){
                if(levels[2][i][0][2] == levels[3][1][1]){
                    lvl_grp_i[1] = i;
                }
            }
            for(let i=0; i<levels[2][lvl_grp_i[1]][1].length; i++){
                if(levels[2][lvl_grp_i[1]][1][i][1] == levels[3][1][2]){
                    lvl_grp_i[2] = i;
                }
            }
            
            let struct = "";
            for(let i=0; i<levels[1].length; i++){
                struct += "<option value='"+i+"'>"+levels[1][i][0]+"</option>"
            }
            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div#all-lvls-set select').html(struct);
            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div#all-lvls-set select option:eq('+(lvl_grp_i[0])+')').prop("selected", true);

            let structure = ["", ""], cnt = 0;
            for(i=0; i<levels[2].length; i++){
                structure[0] += "<option value="+i+">"+levels[2][i][0][0]+"</option>";
                
                if(levels[3][0][1] == 1){
                    structure[1] += (i == levels[2].length-2) ? "<strong>" : "";
                    structure[1] += levels[2][i][0][0];
                    structure[1] += (i == levels[2].length-2) ? "</strong>" : "";
                }else{
                    structure[1] += (i+1 == levels[2].length) ? "<strong>" : "";
                    structure[1] += levels[2][i][0][0];
                    structure[1] += (i+1 == levels[2].length) ? "<strong>" : "";
                }
                structure[1] += (i+1 < levels[2].length) ? " => " : "";
            }
            
            levels[3][0][0] -= (levels[3][0][1] == 1) ? 2 : 1; // If there's a next level
            levels[3][1][1] = levels[2][levels[3][0][0]][0][2];
            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls div#all-lvls select').html(structure[0]);
            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls div#all-lvls select option:eq('+(lvl_grp_i[1])+')').prop("selected", true);
            $("div#org-sections div#sec-2 div#org-opt-2 div#lvls div#lvl-info strong:nth-child(1)").text(date_str(levels[2][levels[3][0][0]][0][1]));
            $("div#org-sections div#sec-2 div#org-opt-2 div#lvls div#lvl-info strong:nth-child(2)").text(levels[2][levels[3][0][0]][0][2]);

            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls div#lvl-path span').html(structure[1]);
            // let sel_lvl_txt = $("div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div#all-lvls-set select option:eq("+levels[3][0][0]+")").text();
            let sel_lvl_txt = $("div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div#all-lvls-set select").val();
            $('div#org-sections div#sec-2 div#org-opt-2 div#grps div#grps-caption strong').text(levels[2][lvl_grp_i[1]][0][0]);
            
            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls-set div#all-lvls-set select').change(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                levels[3][1] = [levels[1][$(this).val()][2], 1, 1];
                lvl_grp_i = [0, 0, 0];

                if(sel_tab_index == 3){
                    transfer[0][0][0][transfer[0][1]] = levels[3][1];
                    transfer[0][0][1][transfer[0][1]] = lvl_grp_i[1];
                }

                reset_lvl_display($('div#org-sections div#sec-2 div#org-opt-2 div.new-change'));
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                // u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1], disp_opts[2][0]]], [0, 0]], "orgs");
                u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
            });
            
            $('div#org-sections div#sec-2 div#org-opt-2 div#lvls div#all-lvls select').change(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                levels[3][0][0] = Number($(this).val());
                let sel_lvl = levels[2][levels[3][0][0]];
                levels[3][1][2] = sel_lvl[1][0][1];
                for(let i=0; i<sel_lvl[1].length; i++){
                    if(sel_lvl[1][i][1] == levels[3][1][2]){
                        // levels[2][1][2] = i;
                        lvl_grp_i[2] = i;
                    }
                }
                levels[3][1][1] = sel_lvl[0][2];

                lvl_grp_i[1] = levels[3][0][0];

                if(sel_tab_index == 3){
                    transfer[0][0][0][transfer[0][1]] = levels[3][1];
                    transfer[0][0][1][transfer[0][1]] = lvl_grp_i[1];
                }

                reset_lvl_display($('div#org-sections div#sec-2 div#org-opt-2 div.new-change'));
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                // u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1], disp_opts[2][0]]], [0, 0]], "orgs");
                u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
            });
        
            if(sel_tab_index == 1){
                show_grps();
            }else{
                show_grps(sel_tab_index-1);
            }
            /* if(sel_tab_index == 2){
                show_grps(1);
            }
            if(sel_tab_index == 3){
                show_grps(2);
            } */
        }
    }
    
    function errorFn(xhr, status, strErr){
        console.log("This error happened: "+strErr);
    }
}

function show_grps(type=0){
    // console.log(levels[1]);
    let curr_lvl = levels[2][lvl_grp_i[1]];
    if(curr_lvl[1].length > 0){
        let curr_grp = curr_lvl[1][lvl_grp_i[2]], struct = "";

        let comp_grp_name = function(grp){
            return grp[0][0][1][0][0]+" "+grp[1];
        }
        let get_grps = function(){
            struct = "";
            
            for(let i=0; i<curr_lvl[1].length; i++){
                struct += "<option value="+i+" ";
                struct += (i == lvl_grp_i[2]) ? "selected" : "";
                struct += ">"+comp_grp_name(curr_lvl[1][i])+"</option>";
            }

            return struct;
        }
        let get_map_tree = function(){
            let before = [[], []];
            let after = [[], []];
            bef_aft[1] = [[], []];
            if(lvl_grp_i[1]-1 >= 0){
                before = levels[2][lvl_grp_i[1]-1];
                sel_tab.find("div#grp-map div#parent-lvls div:nth-child(1) strong").text(before[0][0]);
            }
            if(lvl_grp_i[1]+1 < levels[2].length){
                after = levels[2][lvl_grp_i[1]+1];
                sel_tab.find("div#grp-map div#children-lvls div:nth-child(1) strong").text(after[0][0]);
            }

            for(let i=0; i<before[1].length; i++){
                if(val_exist(before[1][i][1], curr_grp[0][0][1][2][0])){
                    bef_aft[1][0][bef_aft[1][0].length] = before[1][i];
                }
            }
            for(let i=0; i<after[1].length; i++){
                let mother_grp = after[1][i][0][0];
                if(val_exist(curr_grp[1], mother_grp[1][2][0])){
                    bef_aft[1][1][bef_aft[1][1].length] = after[1][i];
                }
            }

            struct = "";
            for(let i=0; i<bef_aft[1][0].length; i++){
                // console.log(bef_aft[1][0][i]);
                struct += "<a id='"+bef_aft[1][0][i][1]+"' href='#' class='light-orange'>"+comp_grp_name(bef_aft[1][0][i])+"</a>";
            }
            sel_tab.find("div#grp-map div#parent-lvls div:nth-child(2)").html(struct);

            sel_tab.find("div#grp-map div#curr-lvl div:nth-child(1) strong").text(curr_lvl[0][0]);
            sel_tab.find("div#grp-map div#curr-lvl div:nth-child(2) span").text(comp_grp_name(curr_grp));
            
            struct = "";
            for(let i=0; i<bef_aft[1][1].length; i++){
                // let mother_grp = bef_aft[1][1][i][0][0];
                struct += "<a id='"+bef_aft[1][1][i][1]+"' href='#' class='light-orange'>"+comp_grp_name(bef_aft[1][1][i])+"</a>";
            }
            sel_tab.find("div#grp-map div#children-lvls div:nth-child(2)").html(struct);

            sel_tab.find("div#grp-map div.map-tree div a").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();

                let lvl = ($(this).closest('div.map-tree').attr('id') == "children-lvls") ? lvl_grp_i[1]+1 : lvl_grp_i[1]-1;
                // lvl_grp_i[1] = $(this).attr('id');
                levels[3][1][1] = levels[2][lvl][0][2];
                levels[3][1][2] = $(this).attr('id');
                
                for(let i=0; i<levels[2][lvl][1].length; i++){
                    if(levels[2][lvl][1][i][1] == levels[3][1][2]){
                        // lvl_grp_i[1] = i;
                    }
                }
                
                for(let i=0; i<levels[2].length; i++){
                    if(levels[2][i][0][2] == levels[3][1][1]){
                        levels[3][0][0] = i;
                    }
                }
                // console.log(levels[2][0]);
                // lvl_grp_i[0] = levels[2][0][0];

                reset_lvl_display($('div#org-sections div#sec-2 div#org-opt-2 div.new-change'));
                bef_aft = [[[], []], [[], []]];

                if(type == 2){
                    transfer[0][0][0][transfer[0][1]] = levels[3][1];
                    transfer[0][0][1][transfer[0][1]] = levels[3][0][0];
                }
                
                // u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1], disp_opts[2][0]]], [0, 0]], "orgs");
                u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");

                return false;
            });
        }
        
        if(type == 0 && sel_tab.attr("id") == "view-grps"){
            sel_tab.find("div#grp-list select").html(get_grps());
            sel_tab.find("div#grp-info strong:nth-child(1)").text(date_str(curr_grp[0][0][1][0][1]));
            sel_tab.find("div#grp-info strong:nth-child(2)").text(curr_grp[1]);
            get_map_tree();

            struct = "<div>";
                struct += "<div>Current Group: <strong>"+comp_grp_name(curr_grp)+"</strong></div>";
                struct += "<div>Members: "+curr_grp[0][0][0][0].length+"; ";
                struct += "Parents: ";
                struct += bef_aft[1][0].length;
                struct += "; ";
                struct += "Children: "+bef_aft[1][1].length+"</div>";
            struct += "</div>";
            sel_tab.find("div#grp-desc").html(struct);
                
    		mems_disp_state(disp_opts[1]);
            sel_tab.find("div#main-room div#list-body div.mems-disp-state.one span:nth-child(1) select").change(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();

                // mems_disp_wrap[0] = $(this).val();
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                disp_opts[1][0] = $(this).val();
                disp_opts[1][1] = mems_data[0][2][1][disp_opts[1][0]];
                // console.log(disp_opts[1]);
                // mems_disp_state(this_state);
                mems_disp_state(disp_opts[1]);

                // let natives = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val());
                disp_opts[2][0] = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val())+1;
                // let other_mem_opts = [disp_opts[2][0]+1];
                // u_page_processor([[[levels[0], levels[3], other_mem_opts], [], [1, disp_opts[1]]], [0, 0]], "orgs");
                u_page_processor([[[levels[0], levels[3]], [], [[1, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
            });
            sel_tab.find("div#main-room div#list-body div.mems-disp-state.two.mems-type div a").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();

                let val = 0;
                if(!$(this).is('.selected')){
                    $(this).addClass('selected');
                    val = 1;
                }else{
                    $(this).removeClass('selected');
                }
                // mems_disp_wrap[1][mems_disp_wrap[0]][$(this).index()] = val;
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                // mems_disp_state(this_state);
                disp_opts[1][1][$(this).index()] = val;
                // console.log(disp_opts[1]);
                mems_disp_state(disp_opts[1]);

                // let natives = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val());
                disp_opts[2][0] = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val())+1;
                // let other_mem_opts = [disp_opts[2][0]+1];
                // u_page_processor([[[levels[0], levels[3], other_mem_opts], [], [1, disp_opts[1]]], [0, 0]], "orgs");
                u_page_processor([[[levels[0], levels[3]], [], [[1, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");

                return false;
            });
            sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span select").change(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                if($(this).closest('span').index() == 1){ // All Selected / All Non-Selected
                    // console.log("In the Selects");
                }else{ // Natives
                    // let natives = parseInt($(this).val());
                    disp_opts[2][0] = parseInt($(this).val())+1;
                    // let other_mem_opts = [disp_opts[2][0]+1];

                    // mems_disp_wrap[0] = $(this).closest('div#list-body').find('div.mems-disp-state.one span:nth-child(1) select').val();
                    // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                    disp_opts[1][0] = $(this).closest('div#list-body').find('div.mems-disp-state.one span:nth-child(1) select').val();
    
                    // u_page_processor([[[levels[0], levels[3], other_mem_opts], [], this_state], [0, 0]], "orgs");
                    u_page_processor([[[levels[0], levels[3]], [], [[1, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
                    // console.log("In the Natives");
                }
            });
            
            sel_tab.find("div#grp-mems-list strong.caption").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();

                let list_height = $(this).closest('div.mem-list-wrapper').find('div.mems-list ul');
                if(!$(this).is('.open')){
                    sel_tab.find("div#grp-mems-list div.mem-list-wrapper").each(function(){
                        $(this).find('strong').removeClass('open');
                        $(this).find('div.mems-list').css("height", "0px");
                    });
                    $(this).addClass('open');
                    $(this).closest('div.mem-list-wrapper').find('div.mems-list').stop().animate( {height: list_height.height()+'px'}, 500 );
                    mems_data[1] = [];
                }else{
                    $(this).removeClass('open');
                    $(this).closest('div.mem-list-wrapper').find('div.mems-list').stop().animate( {height: '0px'}, 500 );
                }
            });
            let disp_rooms = function(curr_tab=0){
                let sel_mems = [], disp_type = 0, struct = "", output = "";
                if(curr_tab == 1){
                }else if(curr_tab == 2){ // Invitation In
                }else if(curr_tab == 3){ // Main Room
                    // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                    // mems_disp_state(this_state);
                    
                    // compose_mem_profiles([0, mems_data[0][0].length], mems_data[0][0], this_state, 0, [sel_tab.find("div#main-room div.mems-list"), false]);
                    compose_mem_profiles([0, mems_data[0][0].length], mems_data[0][0], disp_opts[1], 0, [sel_tab.find("div#main-room div.mems-list"), false]);
                    
                    sel_tab.find("div#main-room div.mems-list ul li").each(function(){
                        data_progress_processor($(this).find('div.profile-pic div.data-progress-bar'));
                    });
                    
                    sel_tab.find("div#main-room div#extra-opts").css("display", "none");
                    if(mems_data[1].length > 0){
                        sel_tab.find("div#main-room div#extra-opts").css("display", "block");
                    }
                    select_mems();
                    
                    if(sel_tab.find("div#main-room strong.caption").is('.open')){
                        sel_tab.find("div#main-room div.mems-list").stop().animate( {height: sel_tab.find("div#main-room div.mems-list ul").height()+'px'}, 500 );
                    }
                    sel_tab.find("div#main-room span#count").text(sel_tab.find("div#main-room div.mems-list ul li").length);

                    if(levels[4].length > 0){
                        let html_data = "<ul id='new-users'>", valid_u = [];
                        html_data += "<li><h3>Make sure to enter an easier to remember password but difficult for strangers to guess.</h3></li>";
                        for(let i=0; i<levels[4].length; i++){
                            // html_data += "<li id='"+levels[4][i][1][1]+"' class='each-row'>";
                            html_data += "<li id='"+i+"' class='each-row'>";
                            html_data += "<div class='mems-list left data'>";
                            let sel_mems_data = get_mems_data(mems_data[0][0], [levels[4][i][1][1]]);
                            // html_data += compose_mem_profiles([0, sel_mems_data.length], sel_mems_data, this_state);
                            html_data += compose_mem_profiles([0, sel_mems_data.length], sel_mems_data, disp_opts[1], 0, ["", true]);
                            html_data += "</div>";
                            // console.log(levels[4][i][1][0]);
                            // html_data += "<div id="+levels[4][i][1][0]+" class='right data select-container'>";
                            html_data += "<div class='right data select-container'>";
                                if(levels[4][i][1][0] == 1){
                                    // html_data += "<p>Username: <strong>"+levels[4][i][0][1]+"</strong> or <strong>"+levels[4][i][0][0]+"</strong>. Either of both can be used as Username during Logins.</p>";
                                    html_data += "<p>Username <em>Select one each. You can use either of them at login.</em>: ";
                                    html_data += "<select id='u-email'>";
                                    for(let j=0; j<levels[4][i][0][0].length; j++){
                                        html_data += "<option value="+j+">"+levels[4][i][0][0][j]+"</option>";
                                    }
                                    html_data += "</select>";
                                    html_data += " or ";
                                    html_data += "<select id='u-cont'>";
                                    for(let j=0; j<levels[4][i][0][1].length; j++){
                                        html_data += "<option value="+j+">"+levels[4][i][0][1][j]+"</option>";
                                    }
                                    html_data += "</select>";
                                    html_data += "<input type='password' id='pass-main' placeholder='Password..' />";
                                    html_data += "<input type='password' id='pass-confirm' placeholder='Confirm Password..' />";
                                    html_data += "<select id='u-type'><option value=0>Ordinary</option><option value=1>Super</option></select> User";

                                    valid_u[valid_u.length] = 1;
                                }else if(levels[4][i][1][0] == 2){
                                    html_data += "<strong>This member does not qualify.</strong> Please visit their Profile Page to restore their Email and/or Contact.";
                                }else{
                                    html_data += "<strong>Already a User</strong>";
                                }
                                html_data += "</div>";
                            html_data += "</li>";
                        }
                        html_data += "<li id='error-space' class='light-orange' style='display: none; text-align: center; clear: both;'></li>";
                        html_data += "<li id='btn-proceed' style='text-align: center; clear: both;'><a href='#' class='btn green'>Proceed</a></li>";
                        html_data += "<br style='clear: both;' />";
                        html_data += "</ul>";
                        $('div#screen-overlay-2 div#overlay-body').html(html_data);
                        $('div#screen-overlay-2 div#overlay-body ul').css( {backgroundColor: '#fff', marginTop: '2%', marginLeft: '2%', padding: '10px'} ).find('li.each-row').css( {clear: 'both'} ).find('div.data').css( {float: 'left', marginRight: '10px', border: '1px solid #ccc'} );
                        $('div#screen-overlay-2 div#overlay-body ul li.each-row div.data:nth-child(2)').css( {width: '300px', padding: '10px'} ).find('input, select').css( {marginBottom: '10px'} );

                        $('div#screen-overlay-2 div#overlay-body ul li#btn-proceed a').css("display", "none");
                        if(valid_u.length > 0){
                            $('div#screen-overlay-2 div#overlay-body ul li#btn-proceed a').css("display", "block");
                        }
                        $('div#screen-overlay-2 div#overlay-body ul li#btn-proceed a').click(function(event){
                            event.preventDefault();
                            event.stopImmediatePropagation();
                            
                            let validate = [[]], mem_u_data = [], error = [["No field should be left empty.", 0], ["Password has to match Confirm Password.", 0]];
                            $(this).closest('ul').find('li.each-row').each(function(){
                                let form_wrapper = $(this).find('div.right.data'), pass_m = form_wrapper.find('input#pass-main'), pass_c = form_wrapper.find('input#pass-confirm'), u_email = form_wrapper.find('select#u-email').val(), u_cont = form_wrapper.find('select#u-cont').val(), u_type = form_wrapper.find('select#u-type').val(), row = $(this).attr('id');
                                
                                pass_m.removeClass('invalid');
                                if(pass_m.val() == ""){
                                    // validate[0][validate.length] = [];
                                    pass_m.addClass('invalid');
                                    error[0][1] = 1;
                                }
                                pass_c.removeClass('invalid');
                                if(pass_c.val() != pass_m.val()){
                                    pass_m.addClass('invalid');
                                    pass_c.addClass('invalid');
                                    error[1][1] = 1;
                                }
                                
                                // if(Number(form_wrapper.attr('id')) == 1){
                                if(levels[4][row][1][0] == 1){
                                    let u_name = [levels[4][row][0][0][u_email], levels[4][row][0][1][u_cont]];
                                    // mem_u_data[mem_u_data.length] = [[levels[4][row][0], pass_m.val(), u_type], levels[4][row][1][1]];
                                    // console.log(u_name);
                                    mem_u_data[mem_u_data.length] = [[u_name, pass_m.val(), u_type], levels[4][row][1][1]];
                                }
                            });
                            
                            let proceed = 1, message = "";
                            if(error[0][1] == 1){
                                message += "<p>"+error[0][0]+"</p>";
                                proceed = 0;
                            }
                            if(error[1][1] == 1){
                                message += "<p>"+error[1][0]+"</p>";
                                proceed = 0;
                            }
                            
                            if(proceed == 1){
                                $('div#screen-overlay-2').css("display", "none");
                                sel_tab.find("div#main-room div#extra-opts").css("display", "none");
                                mems_data[1] = [];
                                levels[4] = [];

                                // let natives = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val());
                                disp_opts[2][0] = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val())+1;
                                // let other_mem_opts = [disp_opts[2][0]+1];
                                // u_page_processor([[[levels[0], levels[3], other_mem_opts], [mem_u_data, [1, 3]], [0, disp_opts[1]]], [4, 5]], "orgs");
                                u_page_processor([[[levels[0], levels[3]], [mem_u_data, [1, 3]], [[0, disp_opts[1]], disp_opts[2]]], [4, 5]], "orgs");
                            }else{
                                $(this).closest('ul').find('li#error-space').css("display", "block").html(message);
                            }
                            // helenaboatemaa@gmail.com, 0207501054

                            return false;
                        });
                    }
                    sel_tab.find("div#main-room div#list-body div#extra-opts a").click(function(event){
                        event.preventDefault();
                        event.stopImmediatePropagation();
    
                        if($(this).index() == 3){ // Make U
                            $('div#screen-overlay-2').css("display", "block");

                            // let natives = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val());
                            disp_opts[2][0] = parseInt(sel_tab.find("div#main-room div#list-body div.mems-disp-state.three span:nth-child(1) select").val())+1;
                            // let other_mem_opts = [disp_opts[2][0]+1];
                            u_page_processor([[[levels[0], levels[3]], [mems_data[1], [0, $(this).index()]], [[0, disp_opts[1]], disp_opts[2]]], [4, 5]], "orgs");
                        }

                        return false;
                    });
                }else{ // Waiting Room
                    sel_tab.find("div#waiting div#list-body a.btn.orange").css("display", "none");
                    if(mems_data[1].length > 0){
                        sel_tab.find("div#waiting div#list-body a.btn.orange").css("display", "block");
                    }
                    let sel_mems_data = get_mems_data(mems_data[0][1][0], curr_grp[0][0][0][2][0]);
                    compose_mem_profiles([0, sel_mems_data.length], sel_mems_data, disp_opts[1], 0, [sel_tab.find("div#waiting div#list-body div.mems-list"), false]);
                    select_mems();
                    
                    sel_tab.find("div#waiting div#list-body a.btn.orange").click(function(event){
                        event.preventDefault();
                        event.stopImmediatePropagation();
    
                        $(this).css("display", "none");
                        let sel_mems = mems_data[1];
                        mems_data[1] = [];
                        // u_page_processor([[[levels[0], levels[3], [1]], sel_mems, [0, disp_opts[1]]], [1, 5]], "orgs");
                        u_page_processor([[[levels[0], levels[3]], sel_mems, [[0, disp_opts[1]], disp_opts[2]]], [1, 5]], "orgs");

                        return false;
                    });
                }
            }
            
            let sel_display = 3;
            sel_tab.find("div#grp-mems-list div.mem-list-wrapper").each(function(){
                if($(this).find('strong.caption').hasClass('open')){
                    sel_display = $(this).index();
                }
            });
            disp_rooms(sel_display);
        }
        
        if(type == 1 && sel_tab.attr("id") == "map-grps"){
            sel_tab.find("div#grp-list select").html(get_grps());
            
            // let map_contents = ["<ul>", "<ul>"], bef_aft = [[[], []], [[], []]];
            let map_contents = ["<ul>", "<ul>"];
            let map_container = sel_tab.find("ul#map-wrapper");
            curr_lvl = levels[2][lvl_grp_i[1]];
            curr_grp = curr_lvl[1][lvl_grp_i[2]];
            
            // Before
            if(lvl_grp_i[1]-1 < 0){
                map_contents[0] += "<li>";
                map_contents[0] += "<div>";
                    map_contents[0] += "Previous Level";
                map_contents[0] += "</div>";
                map_contents[0] += "<strong>No previous level available.</strong>";
                map_contents[0] += "</li>";
            }else{
                bef_aft[1][0] = levels[2][lvl_grp_i[1]-1]; // Before Data
                map_contents[0] += "<li>";
                    map_contents[0] += bef_aft[1][0][0][0]; // Lvl name
                map_contents[0] += "</li>";
                map_contents[0] += "<li class='prev'>";
                for(let i=0; i<bef_aft[1][0][1].length; i++){
                    let mother_grp = bef_aft[1][0][1][i][0][0];
                    map_contents[0] += "<a id='"+i+"' class='light-orange";
                    /* if(val_exist(bef_aft[1][0][1][i][1], curr_grp[0][0][1][2][0])){
                        map_contents[0] += " selected";
                        // bef_aft[0][0][bef_aft[0][0].length] = [bef_aft[1][0][1][i][1], 1];
                    } */
                    map_contents[0] += (val_exist(bef_aft[1][0][1][i][1], curr_grp[0][0][1][2][0])) ? " selected" : "";
                    map_contents[0] += "' href='#'>"+mother_grp[1][0][0]+"</a>";
                }
                map_contents[0] += "</li>";
            }
            map_contents[0] += "<br style='clear: both' />";
            map_contents[0] += "</ul>";
            
            // After
            if(lvl_grp_i[1]+1 >= levels[2].length){
                map_contents[1] += "<li>";
                    map_contents[1] += "<div>";
                    map_contents[1] += "Next Level";
                    map_contents[1] += "</div>";
                    map_contents[1] += "<strong>No next level available.</strong>";
                map_contents[1] += "</li>";
            }else{
                bef_aft[1][1] = levels[2][lvl_grp_i[1]+1]; // After Data
                map_contents[1] += "<li>";
                    map_contents[1] += bef_aft[1][1][0][0]; // Lvl name
                map_contents[1] += "</li>";
                map_contents[1] += "<li class='nxt'>";
                for(let i=0; i<bef_aft[1][1][1].length; i++){
                    let mother_grp = bef_aft[1][1][1][i][0][0];
                    map_contents[1] += "<a id='"+i+"' class='light-orange";
                    /* if(val_exist(curr_grp[1], mother_grp[1][2][0])){
                        map_contents[1] += " selected";
                        // bef_aft[0][1][bef_aft[0][1].length] = [bef_aft[1][1][1][i][1], 1];
                    } */
                    map_contents[1] += (val_exist(curr_grp[1], mother_grp[1][2][0])) ? " selected" : "";
                    map_contents[1] += "' href='#'>"+mother_grp[1][0][0]+"</a>";
                }
                map_contents[1] += "</li>";
            }
            map_contents[1] += "<br style='clear: both' />";
            map_contents[1] += "</ul>";
                
            map_container.css("display", "block");
            map_container.find("li.map-sect").empty();
            map_container.find("li#prev-lvl").html(map_contents[0]);
            
            map_container.find("li#curr-lvl span").text(curr_lvl[0][0]);
            map_container.find("li#curr-lvl div").text(curr_grp[0][0][1][0][0]);
            
            map_container.find("li#nxt-lvl").html(map_contents[1]);
                
            map_container.find("li.map-sect li a.light-orange").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();

                let side = ($(this).closest('li').attr("class") == 'prev') ? 0 : 1;
                let this_grp = bef_aft[1][side][1][$(this).attr("id")], taken = [];
                let action = 0; // Remove
                if(!$(this).is(".selected")){
                    // console.log($(this).attr("id"));
                    $(this).addClass("selected");
                    action = 1; // Add
                }else{
                    $(this).removeClass("selected");
                }
                
                for(let i=0; i<bef_aft[0][side].length; i++){
                    taken.push(bef_aft[0][side][i][0]);

                }
                if(!taken.includes(this_grp[1])){
                    bef_aft[0][side][bef_aft[0][side].length] = [this_grp[1], 0];
                }
                for(let i=0; i<bef_aft[0][side].length; i++){
                    if(bef_aft[0][side][i][0] == this_grp[1]){
                        bef_aft[0][side][i][1] = (action == 1) ? 1 : 0; // Add/Remove
                    }
                }
                
                // console.log("-----------------");
                map_container.find("li#curr-lvl a").click(function(event){ // Save Map
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    
                    u_page_processor([[[levels[0], levels[3]], bef_aft[0], [[0, disp_opts[1]], disp_opts[2]]], [0, 3]], "orgs");
                    
                    return false;
                });
                
                // return false;
            });
        }
        
        if(type == 2 && sel_tab.attr("id") == "transfer-grps"){
            sel_tab.find("div#grp-list select").html(get_grps());
            
            transfer[0][1] = Number(sel_tab.find("div#move-path select").val());
            
            let side_fix = (transfer[0][1] == 0) ? "From: " : "To: ";
            curr_lvl = levels[2][lvl_grp_i[1]];
            curr_grp = curr_lvl[1][lvl_grp_i[2]];
            let side_inscription = side_fix+curr_lvl[0][0]+" - "+comp_grp_name(curr_grp);
            get_map_tree();
            
            sel_tab.find("div#move-path").css("display", "none");
            let show_btn = 0;
            if(transfer[0][1] == 1 || bef_aft[1][0].length > 0 || bef_aft[1][1].length > 0){ // When no Parent nor Children
                sel_tab.find("div#move-path").css("display", "block");
                show_btn = 1;
            }
            
            if(transfer[0][0][0][transfer[0][1]].length == 0){
                transfer[0][0][0][transfer[0][1]] = [levels[3][1][0], curr_lvl[0][2], curr_grp[1]];
                transfer[0][0][1][transfer[0][1]] = lvl_grp_i[1];
            }
            
            sel_tab.find("div#move-path select").change(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                transfer[0][1] = Number($(this).val());
                
                /* if(transfer[0][0][0][transfer[0][1]].length == 0){
                    transfer[0][0][0][transfer[0][1]] = [levels[3][1][0], curr_lvl[0][2], curr_grp[1]];
                    transfer[0][0][1][transfer[0][1]] = lvl_grp_i[1];
                } */
                if(transfer[0][1] == 0 && transfer[0][0][0][transfer[0][1]].length == 0){
                    transfer[0][0][0][transfer[0][1]] = [levels[3][1][0], curr_lvl[0][2], curr_grp[1]];
                    transfer[0][0][1][transfer[0][1]] = lvl_grp_i[1];
                }
                if(transfer[0][1] == 1){
                    transfer[0][0][0][transfer[0][1]] = transfer[0][0][0][0];
                    transfer[0][0][1][transfer[0][1]] = transfer[0][0][1][0];
                }
                // show_grps(type);
                
                levels[3][1] = transfer[0][0][0][transfer[0][1]];
                // console.log(levels[3]);
                levels[3][0][0] = transfer[0][0][1][transfer[0][1]];
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                // u_page_processor([[[levels[0], levels[3], [1]], [], [0, disp_opts[1]]], [0, 0]], "orgs");
                u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
            });
            
            sel_tab.find("div#move-path strong").text(curr_lvl[0][0]+": "+comp_grp_name(curr_grp));
            sel_tab.find("div#set-sides span").css( "border", "1px solid #fff")
            sel_tab.find("div#set-sides span:nth-child("+(transfer[0][1]+1)+")").css( "border", "1px solid green").text(side_inscription);

            if(transfer[0][1] == 0){ // Keep mems data returned in the From set
                transfer[1] = mems_data[0][0];
            }
            transfer[0][0][2][transfer[0][1]] = curr_lvl[0][0]+" - "+comp_grp_name(curr_grp);
            
            let from_validate = (transfer[0][0][0][0].length == 0) ? false : true;
            let to_validate = (transfer[0][0][0][1].length == 0) ? false : true;
            sel_tab.find("div#set-sides a.btn.green").css("display", "none");
            if(from_validate && to_validate){
                // console.log(transfer[0][0][0]);
                if(!arr_equal(transfer[0][0][0][0], transfer[0][0][0][1]) && show_btn == 1){ // If not same/equal
                    sel_tab.find("div#set-sides a.btn.green").css("display", "inline-block");
                }
            }

            sel_tab.find("div#set-sides a.btn.green").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                // $(this).css("display", "none");
                // mems_disp_wrap[0] = 1;
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                disp_opts[1][0] = 1;
                // mems_disp_state(this_state);
                mems_disp_state(disp_opts[1]);
                
                // Filter already taken
                let filter_mems = function(new_data=[], n=0){
                    if(n < transfer[1].length){
                        transfer[1][n][0].id;
                        let mem_found = [];
                        for(let j=0; j<transfer[2].length; j++){
                            if(arr_equal(transfer[2][j][0][0], transfer[0][0][0][0])){ // On From grp
                                for(let k=0; k<transfer[2][j][1].length; k++){
                                    for(let l=0; l<transfer[2][j][1][k][1].length; l++){
                                        if(transfer[1][n][0].id == transfer[2][j][1][k][1][l][0]){
                                            if(transfer[2][j][1][k][1][l][1][1] == 0 || transfer[2][j][1][k][1][l][1][1] == 2){ // Options 1 & 3 does not allow the member to remain in the From grp
                                                mem_found[mem_found.length] = 0;
                                            }else{
                                                mem_found[mem_found.length] = 1;
                                            }
                                        }else{
                                            mem_found[mem_found.length] = 0;
                                        }
                                        // console.log(transfer[1][n][0].id+", "+transfer[2][j][1][k][1][l][0]+", "+transfer[2][j][1][k][1][l][1][1]);
                                    }
                                // }
                                }
                            }
                        }
                        if(!mem_found.includes(1)){
                            new_data[new_data.length] = transfer[1][n];
                        }

                        return filter_mems(new_data, n+=1);
                    }else{
                        return new_data;
                    }
                }
                let allowed_mems_data = filter_mems();
                let sel_side = "div#mems-wrapper div.mems-list:nth-child("+(transfer[0][1]+1)+")";
                compose_mem_profiles([0, allowed_mems_data.length], allowed_mems_data, disp_opts[1], 0, [sel_tab.find(sel_side), false]);
                sel_tab.find(sel_side+" ul li").each(function(){
                    data_progress_processor($(this).find('div.profile-pic div.data-progress-bar'));
                });
                select_mems();

                return false;
            });
            
            let sel_mems_data = get_mems_data(transfer[1], mems_data[1]);
            compose_mem_profiles([0, sel_mems_data.length], sel_mems_data, disp_opts[1], 0, [sel_tab.find("div#inspect-selection div.mems-list"), false]);
            let prefix = (mems_data[1].length > 1) ? "These members" : "This member";
            sel_tab.find("div#inspect-selection div.select-container div#description span").text(prefix);
            let mems_opts = ["in their New Group, all other groups & this group.", "in their New Group, all other groups but no more in this group.", "in their New Group, this group but no other group.", "only in their New Group & nowhere else."];
            let sel_opt = sel_tab.find("div#inspect-selection div.select-container select").val();
            sel_tab.find("div#inspect-selection div.select-container div#description strong").text(mems_opts[sel_opt]);
            sel_tab.find("div#inspect-selection div.select-container select").change(function(){
                sel_tab.find("div#inspect-selection div.select-container div#description strong").text(mems_opts[$(this).val()]);

                sel_tab.find("div#inspect-selection div.select-container div#commit-mems label").css('display', 'none');
                if($(this).val() < 3){
                    sel_tab.find("div#inspect-selection div.select-container div#commit-mems label").css('display', 'inline-block');
                }
            });
            if(mems_data[1].length > 0){
                sel_tab.find("div#inspect-selection").css("display", "inline-block");
            }else{
                sel_tab.find("div#inspect-selection").css("display", "none");
                sel_tab.find("div#mems-wrapper div.mems-list:nth-child("+(transfer[0][1]+1)+")").empty();
            }
            sel_tab.find("div#inspect-selection div.select-container div#commit-mems a.btn.orange").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                let sel_opt = $(this).closest('div.select-container').find('select').val();
                let native = 1;
                if(sel_opt < 3){
                    native = ($(this).closest('div#commit-mems').find('label input').prop("checked")) ? 1 : 0;
                }
                
                let from_i = [transfer[2].length, 0];
                for(let i=0; i<transfer[2].length; i++){
                    if(arr_equal(transfer[2][i][0][0], transfer[0][0][0][0])){
                        from_i[0] = i;
                        from_i[1] = 1;
                    }
                }
                
                let actions = [native, sel_opt];
                if(from_i[1] == 1){ // Exists
                    // console.log(from_i);
                    let to_i = [transfer[2][from_i[0]][1].length, 0];
                    for(let i=0; i<transfer[2][from_i[0]][1].length; i++){
                        if(arr_equal(transfer[2][from_i[0]][1][i][0][0], transfer[0][0][0][1])){
                            to_i[0] = i;
                            to_i[1] = 1;
                        }
                    }
                    let arrange_mems = (to_i[1] == 0) ? [] : transfer[2][from_i[0]][1][to_i[0]][1];
                    for(let i=0; i<mems_data[1].length; i++){
                        arrange_mems[arrange_mems.length] = [mems_data[1][i], actions];
                    }
                    if(to_i[1] == 0){
                        transfer[2][from_i[0]][1][to_i[0]] = [[transfer[0][0][0][1], transfer[0][0][2][1], 1], arrange_mems];
                    }else{
                        transfer[2][from_i[0]][1][to_i[0]][1][transfer[2][from_i[0]][1][to_i[0]][1].length] = arrange_mems;
                    }
                }else{ // New
                    let arrange_mems = [];
                    for(let i=0; i<mems_data[1].length; i++){
                        arrange_mems[arrange_mems.length] = [mems_data[1][i], actions];
                    }
                    transfer[2][from_i[0]] = [[transfer[0][0][0][0], [transfer[0][0][2][0], transfer[1]], 1], [[[transfer[0][0][0][1], transfer[0][0][2][1], 1], arrange_mems]]];
                }
                
                mems_data[1] = [];
                show_grps(type);
                
                return false;
            });
            
            let struct = "";
            for(let i=0; i<transfer[2].length; i++){
                let from_lvl = transfer[2][i][0][1][0];
                let from_cap = "<span id='"+(i+1)+"' class='"+(transfer[2][i][0][2] == 1 ? "open" : "")+"'>From: <strong>"+from_lvl+"</strong></span>";
                
                struct += "<div class='each-trans-progress'>";
                    struct += "<div id='"+i+"' class='from-cap lvl'>"+from_cap+"<a class='clear-from' href='#'>X</a></div>";
                    struct += "<ul id='"+(i+1)+"' class='from-body'>";
                    for(let j=0; j<transfer[2][i][1].length; j++){
                        let to_lvl = transfer[2][i][1][j][0][1];
                        let to_cap = "<span id='"+(i+1)+"' class='"+(transfer[2][i][1][j][0][2] == 1 ? "open" : "")+"'>To: <strong>"+to_lvl+"</strong></span>";
                        
                        struct += "<li class='to-wrapper mems-list'>"
                            struct += "<div id='"+j+"' class='to-cap lvl'>"+to_cap+"<a class='clear-to' href='#'>X</a></div>";
                            // struct += "<ul id='"+(j+1)+"' class='wrap-list'>";
                            struct += "<ul id='wrap-list' class='wrap-list'>";
                            for(let k=0; k<transfer[2][i][1][j][1].length; k++){
                                let mem_id = transfer[2][i][1][j][1][k][0];
                                let sel_mems_data = get_mems_data(transfer[2][i][0][1][1], [mem_id])[0];
                                let name = sel_mems_data[0].name;
                                let id = sel_mems_data[0].id;
                                let birthday = display_birthday(sel_mems_data[0].dob[5]);
                                var get_url = window.location.href+"&p-action=3&on="+id;
                                // struct += compose_mem_profiles([0, sel_mems_data.length], sel_mems_data, this_state);
                                struct += "<li id='"+sel_mems_data[0].id+"' class='mem-row' style='border: 3px solid ";
                                // struct += mem_border_color(sel_mems_data, disp_state);
                                struct += mem_border_color(sel_mems_data, disp_opts[1]);
                                struct += ";'>";
                                    struct += "<div class='profile-pic' title='"+(birthday[0] !== "" ? birthday[0] : "")+"'>";
                                        struct += "<div><img src='../"+sel_mems_data[0].img[2]+"' style='width: 100%;' /></div>";
                                        struct += "<div id='"+sel_mems_data[0].status[2]+"' class='data-progress-bar'><span></span><br style='clear: both;' /></div>";
                                    struct += "</div>";
                                    struct += "<div class='profile-nav'>";
                                        struct += "<a href='#' class='";
                                        struct += (mems_data[1].includes(Number(sel_mems_data[0].id))) ? "selected" : "";
                                        struct += "'></a>";
                                        struct += "<a href='"+get_url+"'>"+name[0];
                                        struct += " <strong>["+sel_mems_data[0].id+"]</strong> ";
                                        struct += i+1;
                                        struct += "<div class='birthday-layout-1 "+birthday[1]+"'></div></a>";
                                    struct += "</div>";
                                    struct += "<div class='two mem-info'>";
                                        struct += "<div class='mem-opts'>";
                                            struct += "<span class='opts'>"+transfer[2][i][1][j][1][k][1][0]+"</span>";
                                            struct += "<span class='opts'>"+transfer[2][i][1][j][1][k][1][1]+"</span>";
                                        struct += "</div>";
                                        struct += "<a href='#' class='clear-mem'>X</a>";
                                    struct += "</div>";
                                struct += "</li>";
                                struct += "</li>";
                            }
                            struct += "<br style='clear: both' />";
                            struct += "</ul>";
                        struct += "</li>";
                    }
                    struct += "<br style='clear: both' />";
                    struct += "</ul>";
                struct += "</div>";
            }
            if(transfer[2].length > 0){
                sel_tab.find("div#approved-selection").css("display", "block");
                sel_tab.find("div#approved-selection div").html(struct);
            }else{
                sel_tab.find("div#approved-selection div").empty();
                sel_tab.find("div#approved-selection").css("display", "none");
            }
            
            sel_tab.find("div#approved-selection div#all-approved div.each-trans-progress ul.from-body li.to-wrapper ul.wrap-list li div.mem-info a.clear-mem").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                let from = $(this).closest('div.each-trans-progress').find('div.from-cap').attr('id');
                let to = $(this).closest('li.to-wrapper').find('div.to-cap').attr('id');
                let mem_id = $(this).closest('li.mem-row').attr('id');
                
                // console.log(from+", "+to+", "+mem_id);
                for(let i=0; i<transfer[2][from][1][to][1].length; i++){
                    if(transfer[2][from][1][to][1][i][0] == mem_id){
                        transfer[2][from][1][to][1].splice(i, 1);
                    }
                }
                if(transfer[2][from][1][to][1].length == 0){
                    transfer[2][from][1].splice(to, 1);
                }
                show_grps(type);
            });
            
            sel_tab.find("div#approved-selection div#all-approved div.each-trans-progress ul.from-body li.to-wrapper div.to-cap a.clear-to").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                let from = $(this).closest('div.each-trans-progress').find('div.from-cap').attr('id');
                let to = $(this).closest('li.to-wrapper').find('div.to-cap').attr('id');

                transfer[2][from][1].splice(to, 1);
                if(transfer[2][from][1].length == 0){
                    transfer[2].splice(from, 1);
                }
                show_grps(type);
            });
            
            sel_tab.find("div#approved-selection div#all-approved div.each-trans-progress div.from-cap a.clear-from").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                let from = $(this).closest('div.each-trans-progress').find('div.from-cap').attr('id');
                transfer[2].splice(from, 1);
                show_grps(type);
            });
            
            sel_tab.find("div#approved-selection a.btn.green").click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
                for(let i=0; i<transfer[2].length; i++){
                    transfer[2][i][0] = transfer[2][i][0][0];
                    for(let j=0; j<transfer[2][i][1].length; j++){
                        transfer[2][i][1][j][0] = transfer[2][i][1][j][0][0];
                    }
                }
                // console.log(transfer[2]);
                let final_data = transfer[2];
                transfer[2] = [];
                // u_page_processor([[[levels[0], levels[3], [1]], final_data, [0, disp_opts[1]]], [0, 4]], "orgs");
                u_page_processor([[[levels[0], levels[3]], final_data, [[0, disp_opts[1]], disp_opts[2]]], [0, 4]], "orgs");
                
                return false;
            });
        }
            
        sel_tab.find("div#grp-list select").change(function(event){
            event.preventDefault();
            event.stopImmediatePropagation();
            
            levels[3][1][2] = levels[2][lvl_grp_i[1]][1][$(this).val()][1];
            // lvl_grp_i[1] = $(this).val();
            for(let i=0; i<levels[2].length; i++){
                if(levels[2][i][0][2] == levels[3][1][1]){
                    lvl_grp_i[1] = i;
                }
            }
            for(let i=0; i<levels[2][lvl_grp_i[1]][1].length; i++){
                if(levels[2][lvl_grp_i[1]][1][i][1] == levels[3][1][2]){
                    lvl_grp_i[2] = i;
                }
            }
            
            if(type == 0){
                reset_lvl_display($('div#org-sections div#sec-2 div#org-opt-2 div.new-change'));
            }

            if(type == 1){
                bef_aft = [[[], []], [[], []]];
            }

            if(type == 2){
                transfer[0][0][0][transfer[0][1]] = levels[3][1];
                transfer[0][0][1][transfer[0][1]] = levels[3][0][0];
                // console.log(transfer[0][0][0]);
            }
            // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
            u_page_processor([[[levels[0], levels[3]], [], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "orgs");
        });
    }
}

const name_change = (selector, action) => { // For Lvls Set, lvl contents & lvl grps
    selector.click(function(event){
        event.preventDefault();
        event.stopImmediatePropagation();
        
        // let type = sel_tab.find("div#new-grp label input").val();
        let type = ($(this).closest('div.new-change').find('label input').prop("checked")) ? 1 : 0;
        let name = $(this).closest('div.new-change').find('input[type=text]').val();
        
        reset_lvl_display($(this).closest('div.new-change'));
        
        // this_state = [mems_disp_wrap[0], mems_disp_wrap[1][mems_disp_wrap[0]]];
        u_page_processor([[[levels[0], levels[3]], [type, name], [[0, disp_opts[1]], disp_opts[2]]], action], "orgs");
    });
}

const reset_lvl_display = selector => {
    selector.find('label input').val(0).prop('checked', false).closest("label").find('span').text('New');
    selector.find('input[type=text]').val("");
    selector.find('input[type=button]').val("Add");
}