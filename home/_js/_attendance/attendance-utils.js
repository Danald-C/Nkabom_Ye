function attendance_processor(action, mode){
    action = treat_empty_arrs(action);
    var postData = {action: JSON.stringify(action), mode};
    
    $.ajax({
        url: "../core/core/core_5.php",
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
        let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
        let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

        att_opts[0][selDisp_mode] = data.data[0][selDisp_mode];
        att_opts[1] = data.data[1];
        levels[3][1] = data.data[2][0][2]; // Current Path
        if(state_obj.sel_state[0][0][3][1][0][1]){ // Assign Path
            state_obj.sel_state[0][0][3][1][0][2] = levels[3][1];
        }
        // console.log("-----------------------");

        att_processReq_traffic([]); // Manage Att Request traffic
        if(data.mode == "att-1"){
            // att_list_disp([true, true]);
            att_list_disp();

    
            let new_pag_data = pagination([pag, start_end, att_opts[0][selDisp_mode]], [0, 0]);
            pag = new_pag_data[0];
            start_end = new_pag_data[1];
            // tabbed_windows();

            
            // GROUPS
            // state_obj.entire_data = data.data[2];
            // let path = state_obj.grp_existing(0)+' div#prime-controls-2 div.block:nth-child(2)';
            // state_obj.sel_state[0][0][5][0] = state_obj.grp_existing(0)+' div#prime-controls-2 div.block:nth-child(2)';
            // state_obj = getGrp_byType(state_obj, path);
            // state_obj = loadGrps(state_obj, mems_data[2][1]);
            // migrantGrps(mems_data[2][1]);
        }
        
        if(data.mode == "att-2"){
        }
    }
    
    function errorFn(xhr, status, strErr){
        console.log("This error happened: "+strErr);
    }
}

// function att_list_disp(reverse){
function att_list_disp(){
    // let list_num = [0, 0];
    att_opts[2][0] = [0, 0];
    
	let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
	let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

    // LOCAL SUNDAY, GOSPEL SUNDAY, ANNUAL OFFERING, COMMUNION WEEK
    let getBy_selType = [0, [], [], []];
    
    /* USING LODASH TO DEEP CLONE
    const lodashClonedeep = require("lodash.clonedeep");
    const arrOfFunction = [() => 2, {
        test: () => 3,
    }, Symbol('4')];
    // deepClone copy by refence function and Symbol
    console.log(lodashClonedeep(arrOfFunction)); */

    let filteredAtt = clone(att_opts[0][selDisp_mode]);
    
    if(selDisp_mode == 1){ // We're in the Grp
        if(state_obj.sel_state[0][0][3][0] == 0){ // If this is the Origin Path
            if(state_obj.sel_state[0][0][3][1][0][0] != "All"){
                if(state_obj.sel_state[0][0][3][1][0][0] >= 0){ // A selected Migrant Grp
                    getBy_selType[0] = 2;
                }else{ // Home selected
                    getBy_selType[0] = 1;
                }
            }
        }else{ // Migrant Path

        }
    }
    for(let i=0; i<filteredAtt.length; i++){
        let each_pathAtt = filteredAtt[i];

        if(state_obj.sel_state[0][0][3][0] == 0){ // If this is the Origin/Host Home Path
            if(getBy_selType[0] == 1 || getBy_selType[0] == 2){ // Group
                // if(typeof each_pathAtt[1][0][0] == 'object' && arr_equal(each_pathAtt[1][0][0], state_obj.sel_state[0][0][3][1][0][2]) && each_pathAtt[1][0][1][0] == state_obj.sel_state[0][2][1] && each_pathAtt[1][0][1][1] == state_obj.sel_state[0][3][1]){
                if(Array.isArray(each_pathAtt[1][0][0]) && arr_equal(each_pathAtt[1][0][0], state_obj.sel_state[0][0][3][1][0][2]) && each_pathAtt[1][0][1][0] == state_obj.sel_state[0][2][1] && each_pathAtt[1][0][1][1] == state_obj.sel_state[0][3][1]){
                    getBy_selType[1].push(each_pathAtt[0]);
                    getBy_selType[2].push(each_pathAtt[2]);
                    getBy_selType[3].push(each_pathAtt[3]);
                }
            }else{ // 0 Main / Grp 'All'
                getBy_selType[1].push(each_pathAtt[0]);
                getBy_selType[2].push(each_pathAtt[2]);
                getBy_selType[3].push(each_pathAtt[3]);
            }
        }else{ // Migrant Path
            getBy_selType[1][i] = [...each_pathAtt[0]];
            getBy_selType[2][i] = [...each_pathAtt[2]];
            getBy_selType[3][i] = [...each_pathAtt[3]];
            
            if(state_obj.sel_state[0][0][3][1][1] > 0){ // 1 By Us/Me; 2 By Origin/Host
                for(let j=0; j<getBy_selType[1][i].length; j++){
                    let sess_num = [];
                    for(let k=0; k<getBy_selType[1][i][j][0][1].length; k++){
                        let each_sess = getBy_selType[1][i][j][0][1][k];
                        let by_us = state_obj.sel_state[0][0][3][1][1] == 1 && each_sess[2][0].length == 0;
                        let by_origin = state_obj.sel_state[0][0][3][1][1] == 2 && each_sess[2][0].length > 0;
                        if(by_us || by_origin){
                            sess_num[sess_num.length] = Number(each_sess[2][1]);
                        }
                    }
                    let newHead_sess = [];
                    for(let k=0; k<getBy_selType[1][i][j][0][1].length; k++){
                        let each_sess = getBy_selType[1][i][j][0][1][k];
                        if(sess_num.includes(Number(each_sess[2][1]))){
                            newHead_sess[newHead_sess.length] = each_sess;
                        }
                        
                        for(let l=1; l<getBy_selType[1][i][j].length; l++){
                            let each_mem = getBy_selType[1][i][j][l];
                            let newMem_sess = [];
                            for(let m=0; m<each_mem[1].length; m++){
                                if(sess_num.includes(Number(each_mem[1][m][1]))){
                                    newMem_sess[newMem_sess.length] = each_mem[1][m];
                                }
                            }
                            getBy_selType[1][i][j][l][1] = newMem_sess;
                        }
                    }
                    getBy_selType[1][i][j][0][1] = newHead_sess;
                }
            }else{ // 0 By Both
            }
        }
    }
    // console.log(state_obj.sel_state[0][0][3]);
    
    let new_pag_data = pagination([pag, start_end, getBy_selType[1]], [1, 1]);
    pag = new_pag_data[0];
    start_end = new_pag_data[1];
    
    let structure = "<ul id='att-list'>";
    for(let i=start_end[0]; i<start_end[1]; i++){
        // let set_data = reverse_arr(getBy_selType[1][i]);
        let set_data = getBy_selType[1][i];
        for(let j=0; j<set_data.length; j++){ // Sessions in the day
            let day = set_data[j];
            if(day[0][1].length > 0){
                let renum_sess = 1;
                structure += "<li id='"+j+"' dt='"+set_data[j][0][0]+"'>";
                    structure += "<div class='heading'><a id='top' href='#' class='att-sel'>1</a>";
                    structure += "Date: "+date_str(day[0][0]);
                    structure += "; Sessions: "+day[0][1].length;
                    structure += "; Group: ";
                    structure += (arr_equal(getBy_selType[2][i][3], levels[3][1])) ? "Main/Home" : getBy_selType[2][i][2];
                    structure += "; Type: ";
                    // structure += (state_obj.sel_state[0][0][3][0] == 0) ? "Host" : "Guest";
                    if(state_obj.sel_state[0][0][0] == 0){
                        if(getBy_selType[3][i][0] == 0){
                            structure += "Host";
                        }else{
                            structure += "Guest";
                        }
                    }
                    // structure += (state_obj.sel_state[0][0][0] == 0 && getBy_selType[3][i][0] == 0) ? "Host" : "Guest";
                    structure += "</div>";
                    structure += "<div class='body'>";
                    // day[0][1] = reverse_arr(day[0][1]);
                    // day[0][1] = day[0][1];
                    for(let k=0; k<day[0][1].length; k++){ // Sessions in the day
                        let each_session = day[0][1][k]; // Session/Column
                        // console.log(each_session[2][1]);
                        let mem_active = [];
                        for(let l=1; l<day.length; l++){ // Mems
                            mem_active[mem_active.length] = day[l][1][k][0][1]; // Mem Active State
                        }
                        structure += "<div id='"+each_session[2][1]+"' rns="+renum_sess+" class='session";
                        structure += (mem_active.includes(0)) ? " active-0" : " active-1";
                        structure += "'>";
                            structure += "<div class='cell'>";
                                structure += "<a id='sub' href='#' class='att-sel'>1</a>";
                                structure += "<span style='color: ";
                                structure += (each_session[1] == 1) ? "green" : "#e67300"; // Saved / Unsaved Progress
                                structure += "'>Session";
                                // structure += " "+(k+1)+":</span> ";
                                structure += " "+getSess_count(k, day[0][1].length)+":</span> ";
                            structure += "</div>";
                            structure += "<div class='cell";
                            if(each_session[0][2].includes(1)){
                                // [0] All Grps; [1] All Sects
                                if(each_session[0][2][1] == 1 && each_session[0][2][2] == 0){
                                    structure += " chain-2";
                                }else if(each_session[0][2][1] == 0 && each_session[0][2][2] == 1){
                                    structure += " chain-1";
                                }else{
                                    structure += " chain-3";
                                }
                            }
                            structure += "' style='color: ";
                            structure += (each_session[1] == 1) ? "green" : "#e67300"; // Saved / Unsaved Progress
                            structure += "'>"+each_session[0][0]+" </div>";

                            structure += "<div class='cell' title='Tracking ";
                            structure += (each_session[0][1] == 1) ? "On" : "Off"; // Tracking
                            structure += "'>";
                                structure += "<strong style='color: ";
                                structure += (each_session[0][1] == 1) ? "green" : "red"; // Tracking
                                structure += "'>";
                                    structure += (each_session[0][1] == 1) ? "&#x2713;" : "&#x2715;"; // Tracking
                                structure += "</strong>";
                            structure += "</div>";
                            structure += "<div class='cell'>";
                                structure += "<a href='#' class='open btn green'><strong style='font-size: 1.2em;'>&#xf044;</strong> Open</a>"; /* &#xf044; */
                                structure += "<a href='#' class='sheet btn orange'><strong style='font-size: 1.2em;'>&#xf4d5;</strong> Sheet</a>"; /* &#xf518; */
                            structure += "</div>";
                        structure += "</div>";

                        renum_sess ++;
                        // list_num[0] += 1;
                        att_opts[2][0][0] += 1;
                    }
                    structure += "</div>";
                structure += "</li>";
                structure += "<br style='clear: both;' />";
            }
        }
    }
    structure += "<br style='clear: both;' />";
    structure += "</ul>";
    
    if(disp_opts[0] > 0){
        // console.log(att_opts[1]);
        if(att_opts[1][2][1] >= 0){
            $(prime_controls+'1 div.block:nth-child(2) select:nth-child(2)').val(0);
            let att_data = getSess_col(att_opts[1][1], att_opts[1][2][1]);
            process_count(att_data);
        }else{
			defaultAtt_page(4);
        }
    }else{
        mems_options(mems_data[2][1], [0, 1]); //
        sel_window_listCount(att_opts[2][0][0], att_opts[2][0][1]);
    }
    
	if(selDisp_mode == 0 || (selDisp_mode == 1 && state_obj.existing.length > 0)){ // Grp list must not be empty
        $(page_elem_selectors().page+' #mems-middle div.block:first').html(structure).animate( {height: $(page_elem_selectors().page+' #mems-middle div.block:first').find('ul#att-list').height()+'px'}, '200' );

        $(page_elem_selectors().page+' #mems-middle div.block:first ul#att-list li').each(function(){
            $(this).find('div.body div.session').each(function(){
                let getActive = $(this).attr('class').split(' ');
                $(this).css( {'border-bottom': '2px solid green'} );
                if(getActive.includes("active-0")){
                    $(this).css( {'border-bottom': '2px solid red'} );
                }

                $(this).find('div.cell').each(function(){
                    let getChained = $(this).attr('class').split(' ');
                    if(getChained.length > 1){
                        let chainType = 1;
                        if(getChained[1] == "chain-2"){
                            chainType = 2;
                        }
                        if(getChained[1] == "chain-3"){
                            chainType = 3;
                        }
                        $(this).css( {backgroundImage: 'url(_assets/chain-'+chainType+'.svg)', backgroundRepeat: 'no-repeat',  backgroundSize: '40px 20px',  backgroundPosition: '95% 0'} );
                    }
                });
            });
        });
    }
    
    $(page_elem_selectors().page+' #mems-middle div.block:first ul li div:nth-child(2) a.open').click(function(event){
        event.preventDefault();
        event.stopImmediatePropagation();
        
        let day_date = $(this).closest("li").attr("dt");
        let att_data = getSess_col(day_date, $(this).closest("div.session").attr("id"));

        // att_opts[2][2] = false;
        process_count(att_data);

        prev_next(att_data, $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span#att-prev-next'), 1);
        
        openAtt_Page(day_date, att_data);
        
        return false;
    });
    
    $(page_elem_selectors().page+' #mems-middle div.block:first ul li div:nth-child(2) a.sheet').click(function(event){
        event.preventDefault();
        event.stopImmediatePropagation();
        
        let day_date = $(this).closest("li").attr("dt");
        let sel_sess = $(this).closest("div.session").attr("id");
        let att_data = getSess_col(day_date, sel_sess);

        // att_opts[2][2] = false;
        process_count(att_data);

        att_opts[2][1] = [[[day_date, [att_data[2][1][1]]], 1]];
        composeAtt_sheets(att_opts[2][1]);
        
        return false;
    });

    $(page_elem_selectors().page+' #mems-middle div.block:first ul li div a.att-sel').click(function(event){
        // event.preventDefault();
        event.stopImmediatePropagation();
        
        let day_date = $(this).closest("li").attr("dt"), action = [1, true];
        if(!$(this).is('.selected')){ // Selected
            $(this).addClass('selected');
            
            if($(this).attr('id') == "top"){
                action[0] = 0;

                let children = 0;
                $(this).closest("li").find("div.body div.session").each(function(){
                    let clear_elem = $(this).find('div.cell a.att-sel');
                    if(clear_elem.hasClass('selected')){
                        clear_elem.removeClass('selected');
                        // att_opts[2][0][0] -= 1;
                        att_opts[2][0][1] -= 1;
                    }
                    children += 1;
                });
                // att_opts[2][0][0] += children;
                att_opts[2][0][1] = 0;
                att_opts[2][0][1] += children;
            }else{
                // att_opts[2][0][0] += 1;
                att_opts[2][0][1] += 1;
                
                if($(this).closest("li").find("div.heading a.att-sel").hasClass('selected')){ // Sub clicked but top already selected
                    $(this).closest("li").find("div.heading a.att-sel").removeClass('selected'); // Unselect it
                    let children = 0;
                    $(this).closest('li').find("div.session").each(function(){
                        children += 1;
                    });
                    // att_opts[2][0][0] -= children;
                    att_opts[2][0][1] -= children; // Top adds all children, subtract them
                    
                    for(let i=0; i<att_opts[2][1].length; i++){
                        if(att_opts[2][1][i][0][0] == day_date){
                            att_opts[2][1][i][0][1] = [];
                        }
                    }
                }else{ // Sub selected but Top unselected
                    let children = 0, sel_match = 0;
                    $(this).closest('li').find("div.session").each(function(){
                        if($(this).find("a.att-sel").hasClass('selected')){
                            sel_match += 1; // Count all selected children
                        }
                        children += 1; // Count all the children
                    });
                    if(sel_match == children){ // If all children happens to be selected
                        $(this).closest('li').find("div.session a.att-sel").removeClass('selected'); // Unselect the children
                        $(this).closest("li").find("div.heading a.att-sel").addClass('selected'); // Select the Top instead
                    }
                }
            }
        }else{ // Unselected
            if($(this).attr('id') == "top"){
                let children = 0;
                $(this).closest("li").find("div.body div.session").each(function(){
                    children += 1;
                });
                // att_opts[2][0][0] -= children;
                att_opts[2][0][1] -= children;
                action[0] = 0;
            }else{
                // att_opts[2][0][0] -= 1;
                att_opts[2][0][1] -= 1;
            }
            
            $(this).removeClass('selected');
            action[1] = false;
        }
        // if(att_opts[2][0][1] == 0){
        if(att_opts[2][0][1] > 0){
            // att_opts[2][0][1] = 1;
            // att_opts[2][0][0] = 1; *
            $(prime_controls+'3 div#atts.block.disp-opts div#set-1 a.att-clear, '+prime_controls+'3 div#atts.block.disp-opts div#set-1 a.att-sheet').css("display", "inline-block");
        }else{
			defaultAtt_page(1);
        }
        
        let clear_type = $(this).attr('id'), sess_num = (clear_type == 'sub') ? $(this).closest("div.session").attr("id") : -1; // clear_type: top 'entire day' / sub 'sess'
        let att_data = getSess_col(day_date, sess_num);
        

        // Indicators for selected
        let taken = [[], 0];
        for(let i=0; i<att_opts[2][1].length; i++){
            if(att_opts[2][1][i][0][0] == day_date){
                taken[0][taken[0].length] = 1;
                taken[1] = i;
            }else{
                taken[0][taken[0].length] = 0;
            }
        }

        if(action[1]){ // Take
            if(!taken[0].includes(1)){ // Date not taken already
                let i = att_opts[2][1].length;
                att_opts[2][1][i] = [[day_date, []], (action[0] == 1) ? 1 : 0];
                if(action[0] == 0){ // Top
                    for(let j=0; j<att_data[1][0][1].length; j++){
                        att_opts[2][1][i][0][1][att_opts[2][1][i][0][1].length] = att_data[1][0][1][j][2][1];
                    }
                }else{
                    att_opts[2][1][i][0][1][att_opts[2][1][i][0][1].length] = att_data[2][1][1];
                }
            }else{ // Date taken already
                if(action[0] == 0){ // Top
                    att_opts[2][1][taken[1]][1] = 0; // 0 Date / 1 Sess
                    att_opts[2][1][taken[1]][0][1] = [];
                    
                    for(let i=0; i<att_opts[2][1].length; i++){
                        if(att_opts[2][1][i][0][0] == att_data[1][0][0]){
                            for(let j=0; j<att_data[1][0][1].length; j++){
                                att_opts[2][1][i][0][1] = att_data[1][0][1][j][2][1];
                            }
                        }
                    }
                }else{ // Sub
                    att_opts[2][1][taken[1]][0][1][att_opts[2][1][taken[1]][0][1].length] = att_data[2][1][1];
                    att_opts[2][1][taken[1]][1] = 1;
                }
            }
        }else{ // Remove
            if(action[0] == 0){ // Top
                att_opts[2][1].splice(taken[1], 1);
            }else{ // Sub
                for(let i=0; i<att_opts[2][1][taken[1]][0][1].length; i++){
                    if(att_opts[2][1][taken[1]][0][1][i] == att_data[2][1][1]){
                        att_opts[2][1][taken[1]][0][1].splice(i, 1);
                    }
                }
                if(att_opts[2][1][taken[1]][0][1].length == 0){
                    att_opts[2][1].splice(taken[1], 1);
                }else{
                    att_opts[2][1][taken[1]][1] = 1;
                }
            }
        }
        
        
        // list_num[1] = att_opts[2][0][0]; // Att count
        // att_opts[2][0][1] = att_opts[2][0][0];
        sel_window_listCount(att_opts[2][0][0], att_opts[2][0][1]);

       att_opts[2][1] = att_reOrderSelections(att_opts[2][1]);
       $(prime_controls+'3 div#atts.block.disp-opts div#set-1 a.att-clear, '+prime_controls+'3 div#atts.block.disp-opts div#set-1 a.att-sheet').click(function(event){
            event.preventDefault();
            event.stopImmediatePropagation();
            
            defaultAtt_page(1);
			defaultAtt_page();
            let appliedClass = $(this).attr('class').split(' ');
            if(appliedClass.includes('att-clear')){
                let desc_data = [[[mems_data[1], att_opts[1], state_obj.sel_state[0][0]], att_opts[2][1]], 2];
                att_opts[2][1] = [];
                attendance_processor([desc_data, 1], "att-1");
            }
            if(appliedClass.includes('att-sheet')){
                let att_data = getSess_col(att_opts[2][1][0][0][0], att_opts[2][1][0][0][1][att_opts[2][1][0][0][1].length-1]);
                setSelected(selDisp_mode, att_data); // Assign the very first sess

                process_count(att_data);

                composeAtt_sheets();
            }
            
            return false;
        });
        
        return false;
    });
    // 0553572710
}


const process_count = (att_data=[]) => {
	let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
	let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

    att_opts[2][0] = [0, att_opts[2][0][1]];
    if(selDisp_mode == 1){
        for(let i=0; i<state_obj.sel_state[2][0][0][1]["grp_arr"].length; i++){
            if(state_obj.sel_state[2][0][0][1]["grp_arr"][i][3] == state_obj.sel_state[0][3][1]){
                att_opts[2][0][0] = state_obj.sel_state[2][0][0][1]["grp_arr"][i][1].length;
            }
        }
    }else{
        att_opts[2][0][0] = state_obj.sel_mems[1].length;
    }
    
    // console.log(state_obj.sel_state[2][0][0][1]["grp_arr"]);
    if(att_data.length > 0){
        att_opts[2][0][1] = 0;
        for(let i=1; i<att_data[1].length; i++){
            if(att_data[1][i][1][att_data[2][1][0]][0][0] == 1){
                att_opts[2][0][1] += 1;
            }
        }
    }

    sel_window_listCount(att_opts[2][0][0], att_opts[2][0][1]);
    // return att_opts[2][0];
}

// Rearrange the Days
const att_reOrderSelections = selections => {
    let rearrangeDate = [[], [], [], []];
    for(let i=0; i<selections.length; i++){
        let splitDate = selections[i][0][0].split('-');
        if(!rearrangeDate[0].includes(splitDate[0])){ // Yr
            rearrangeDate[0][rearrangeDate[0].length] = splitDate[0];
        }
        if(!rearrangeDate[1].includes(splitDate[1])){ // Mnth
            rearrangeDate[1][rearrangeDate[1].length] = splitDate[1];
        }
        if(!rearrangeDate[2].includes(splitDate[2])){ // Day
            rearrangeDate[2][rearrangeDate[2].length] = splitDate[2];
        }
    }
    for(let i=0; i<rearrangeDate.length; i++){
        rearrangeDate[i] = rearrangeInt_arr(rearrangeDate[i]); // Reorder Yr Mnth Day from smallest to biggest
    }
    for(let i=0; i<rearrangeDate[0].length; i++){
        for(let j=0; j<rearrangeDate[1].length; j++){
            for(let k=0; k<rearrangeDate[2].length; k++){
                for(let l=0; l<selections.length; l++){
                    let splitDate = selections[l][0][0].split('-');
                    if(arr_equal([rearrangeDate[0][i], rearrangeDate[1][j], rearrangeDate[2][k]], splitDate)){
                        rearrangeDate[3][rearrangeDate[3].length] = selections[l];
                    }
                }
            }
        }
    }
    selections = rearrangeDate[3];

    return selections;
}


const prepSelected = (selDisp_mode, att_data) => {
    // console.log(att_data);
    for(let i=1; i<att_data[1].length; i++){
        let memAtt_sessions = att_data[1][i][1]; // [0] Mem id
        for(let j=0; j<memAtt_sessions.length; j++){
            if(memAtt_sessions[j][0][0] == 1 && memAtt_sessions[j][1] == att_data[2][1][1]){
                mems_data[1][mems_data[1].length] = parseInt(att_data[1][i][0]); // Mems id
            }
        }
    }
    
    setSelected(selDisp_mode, att_data);
    
    defaultAtt_page(3);
    
    disp_opts[0] = 2;
    state_obj.sel_state[0][0][5][1] = [1, 1];
    migrantGrps(mems_data[2][1]);
}
const setSelected = (selDisp_mode, att_data) => {
    // console.log(att_data);
    att_opts[1][0] = [selDisp_mode, [state_obj.sel_state[0][2][1], state_obj.sel_state[0][3][1]]];
    att_opts[1][1] = att_data[1][0][0]; // Date
    att_opts[1][2][1] = att_data[2][1][1]; // Session/Column number
    att_opts[1][3] = att_data[1][0][1][att_data[2][1][0]][0][0]; // Subject
    att_opts[1][4] = att_data[1][0][1][att_data[2][1][0]][1]; // Save Type 'saved/unsaved'
    att_opts[1][5] = att_data[1][0][1][att_data[2][1][0]][0][1]; // Track
    att_opts[1][6] = att_data[1][0][1][att_data[2][1][0]][0][2]; // Create 4 others
}

const getSess_col = (day_date, sess_num=-1) => {
	let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
	let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

    let session = [[0, 0], [0, 0]];
    // console.log("Okay right here..");
    for(let i=0; i<att_opts[0][selDisp_mode].length; i++){
        if(arr_equal(att_opts[0][selDisp_mode][i][1][0][0], state_obj.sel_state[0][0][3][1][0][2])){ // On Curr Home Path
            for(let j=0; j<att_opts[0][selDisp_mode][i][0].length; j++){ // The index above has changed due to reverse(). So get actual index.
                if(att_opts[0][selDisp_mode][i][0][j][0][0] == day_date){
                    session[0] = [i, j];
                }
            }
        }
    }

    let selPath_att = (att_opts[0][selDisp_mode].length > 0) ? att_opts[0][selDisp_mode][session[0][0]] : [[], []], sel_attDay = (selPath_att[0].length > 0) ? selPath_att[0][session[0][1]] : [["", []]];
    for(let i=0; i<sel_attDay[0][1].length; i++){
        if(sel_attDay[0][1][i][2][1] == sess_num){ // On sess num
            session[1][0] = i;
            session[1][1] = sel_attDay[0][1][i][2][1];
        }
    }

    return [selPath_att, sel_attDay, session];
}

const prev_next = (att_data, elem, mode=1) => {
    let nxt_prev_elem = $(this).closest('span#att-prev-next');
    let attNxtPrev = [[], []];
    let nxtAtt_sess = [[], []];
    if(mode == 1){ // Next
        elem.find('span.nxt-prev-container:nth-child(1) a').css('display', 'inline-block');
        elem.find('span.nxt-prev-container:nth-child(2) a').css('display', 'inline-block');
        if(att_data[2][1][0] < 0){
            att_data[2][0][1] -= 1;
            attNxtPrev[mode] = att_data[0][0][att_data[2][0][1]];
            nxtAtt_sess[mode] = attNxtPrev[mode][0][1][attNxtPrev[mode][0][1].length-1];
        }else{
            attNxtPrev[mode] = att_data[1];
            nxtAtt_sess[mode] = attNxtPrev[mode][0][1][att_data[2][1][0]];
        }
    }else{ // Prev
        elem.find('span.nxt-prev-container:nth-child(1) a').css('display', 'inline-block');
        elem.find('span.nxt-prev-container:nth-child(2) a').css('display', 'inline-block');
        if(att_data[2][1][0] >= att_data[1][0][1].length){
            att_data[2][0][1] += 1;
            attNxtPrev[mode] = att_data[0][0][att_data[2][0][1]];
            nxtAtt_sess[mode] = attNxtPrev[mode][0][1][0];
        }else{
            attNxtPrev[mode] = att_data[1];
            nxtAtt_sess[mode] = attNxtPrev[mode][0][1][att_data[2][1][0]];
        }
    }
    // console.log(att_data[0][0]);
    if(att_data[2][0][1]-1 < 0 && att_data[2][1][0]-1 < 0){
        att_data[2][1][0] = 0;
        elem.find('span.nxt-prev-container:nth-child(2) a').css('display', 'none');
    }
    if(att_data[2][0][1]+1 >= att_data[0][0].length && att_data[2][1][0]+1 >= attNxtPrev[mode][0][1].length){
        elem.find('span.nxt-prev-container:nth-child(1) a').css('display', 'none');
    }

    return [attNxtPrev[mode], nxtAtt_sess[mode]];
}

const openAtt_Page = (day_date, att_data) => {
    let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
    let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

    mems_data[1] = [];
    // Make sure has mems
    if(att_data[1].length > 1){ // Create for All Sections will process even on sections with empty mems list
		// prep_mems(state_obj.sel_state[2][0]);
        prepSelected(selDisp_mode, att_data);
        // console.log(mems_data[1])
        
        mems_options(mems_data[2][1], [1, 1]); //
        
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').val(att_opts[1][3]);
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 p#att-path').empty().text(state_obj.sel_state[0][0][4]);
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 p#att-date-desc').empty().text("Date: "+date_str(day_date)+"; Session: "+(getSess_count(att_data[2][1][0], att_data[1][0][1].length)));
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 p#att-mode').empty().text("UPDATE");

        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 a#att-sheet, '+prime_controls+'3 div#atts.block.disp-opts div#set-3 span#att-prev-next').css("display", "inline-block");

        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper #track').addClass('selected').html('&#x2713;');
        if(att_opts[1][5] == 0){ // Track
            $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper #track').removeClass('selected').html('&#x2715;');
        }
        if(selDisp_mode == 1){
            $(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "inline-block");
            $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a#create-4-all-1').addClass('selected').html('&#x2713;');
            if(att_data[1][0][1][att_data[2][1][0]][0][2][1] == 0){ // 4 All Grps
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a#create-4-all-1').removeClass('selected').html('&#x2715;');
            }
            $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a#create-4-all-2').addClass('selected').html('&#x2713;');
            if(att_data[1][0][1][att_data[2][1][0]][0][2][2] == 0){ // 4 All Sections
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a#create-4-all-2').removeClass('selected').html('&#x2715;');
            }
        }
        
        if(state_obj.sel_state[0][0][0] == 1){ // Was created for you. In the Foreign, Subscribed
            // console.log(att_data[1][0][1][att_data[2][1][0]]);
            if(att_data[1][0][1][att_data[2][1][0]][2][0].length > 0){ // Was created for us, simply disable check
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').attr("disabled", true);
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a.check').css("display", "none");
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper span.check').css("display", "inline-block");
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.4-all').css("display", "inline-block");
            }else{ // Was created by Us, simply hide 4-all
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').attr("disabled", false);
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a.check').css("display", "inline-block");
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper span.check').css("display", "none");
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "none");
                att_opts[1][6] = [0, 0, 0];
            }
        }else{
			if(state_obj.sel_state[0][0][1] == 1 || selDisp_mode == 0){ // It's Local / Main
				$(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "none");
			}
        }
    }
}

const defaultAtt_page = (type=0) => {
    let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
    let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();

    if(type == 4){
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').attr("disabled", false);
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "none");
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.4-all').css("display", "inline-block");

        disp_opts[0] = 0;
        state_obj.sel_state[0][0][5][1] = [1, 1];
        migrantGrps(mems_data[2][1]);
    
        mems_options(mems_data[2][1], [0, 1]); //
        mems_options(mems_data[2][1], [1, 0]); // Show / Hide for Atts

        defaultAtt_page(2);
        defaultAtt_page(1);
        defaultAtt_page();
        
        setAtt_default($(prime_controls+'1 div.block select#mode'));
        att_list_disp();
    }else if(type == 3){
        $(page_elem_selectors().page+' div#mems-middle div.block').css("display", "none");

        let selDisp_mode = $(prime_controls+'1 div.block select#mode').val();
        $(prime_controls+'2 div.block:nth-child(1)').css("display", "none");
        if(selDisp_mode == 1){
            state_obj.sel_state[0][0][3][1][0][0] = "Local/Home"
        }else{
            if(att_opts[1][6][1] == 1){ // Create 4 All is already Activated
                $(prime_controls+'3 div#atts.block.disp-opts div#set-3 a#create-4-all-1').css("display", "none");
            }
        }
        mems_options(mems_data[2][1], [2, 0]); //
    }else if(type == 2){
        att_opts[1] = [[0, [0, 0]], "", [[], -1], "", 0, 1, [0, 0, 0]];
        att_opts[2] = [[0, 0], []];
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').val(""); // Subject
        mems_data[1] = [];
    }else if(type == 1){
        $(page_elem_selectors().page+' div#mems-middle div.block').css("display", "none");
        $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(1)').css("display", "block");
        $(prime_controls+'3 div#atts.block.disp-opts div#set-1 a.att-clear, '+prime_controls+'3 div#atts.block.disp-opts div#set-1 a.att-sheet').css("display", "none");

        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a').removeClass('selected');
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.check-wrapper a#track').addClass('selected').html('&#x2713;');
    }else{
        att_opts[1][0] = [selDisp_mode, [state_obj.sel_state[0][2][1], state_obj.sel_state[0][3][1]]];
    }
}

const setAtt_default = elem => {
    elem.closest('div#mems-top').find('div#prime-controls-2 div.block:nth-child(1)').css("display", "none")
    
    let path_grps = state_obj.grp_existing(2)+' div.group-header';
    // let top_opts = 1;

    if(elem.val() == 1){ // Group
        state_obj.sel_state[0][0][5][1] = [1, 1];
        // console.log(att_opts[0]);
        if(att_opts[0][1].length > 0){ // When Grp Att elem not empty.
            load_attendance();
        }
        
        $(state_obj.grp_existing(0)+' div#prime-controls-2 div.block:nth-child(1) select#type-1-0-0').val(state_obj.sel_state[0][0][1]); // Always ensure Local is selected.
        elem.closest('div#page-body').find('div#mems-middle div.block:first').empty()
        // top_opts = 2;
        elem.closest('div#mems-top').find('div#prime-controls-2 div.block:nth-child(1)').css("display", "block")
    }else{ // Main
        mems_options(mems_data[2][1], [1, 0]); // Show / Hide for Atts
    }
    att_list_disp();
    
    // elem.closest('div#mems-top').find('div#prime-controls-2 div.block:nth-child('+top_opts+')').css("display", "block")
}

const load_attendance = () => {
    let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';
    $(page_elem_selectors().page+' #mems-middle div.block:first').css("display", "block");

    let get_sel_mems = [];
    /* let get_sel_mems = [].concat(mems_data[1]);
    let get_sel_mems = mems_data[1].slice();
    let get_sel_mems = [...mems_data[1]];
    let get_sel_mems = Array.from(mems_data[1]); */
    /* const personObj = { name: 'Lorem Ipsum', age: 80 }
    const psersonCopy = Object.assign({}, personObj, { number: 99 })
    const psersonCopy = {...personObj} */
    /* function changeVal(person){
        var newPersonObj = JSON.parse(JSON.stringify(person))
        newPersonObj.age = 25;
        return newPersonObj;
    }
    var alex = { name: 'xyz', age: 30 }
    var alexChanged = changeVal(alex); */

    mems_data[1].map(mem_id => get_sel_mems.push(mem_id));
    state_obj.sel_state[0][0][5][0] = prime_controls+'2 div.block:nth-child(1)';
    defaultAtt_page();
    let desc_data = [[[get_sel_mems, att_opts[1], state_obj.sel_state[0][0]], []], 0];
    attendance_processor([desc_data, 0], "att-1");
}

const att_processReq_traffic = (req_data, type=0) => {
    
    if(type == 1){
        let send_attReq = true;
        if(req_queue[0] == 1){
            req_queue[1][req_queue[1].length] = [req_data, mems_data[2][1]];
            // console.log(att_queue);
            send_attReq = false;
        }
        if(send_attReq){
            req_queue[0] = 1;
            attendance_processor(req_data[0], req_data[1]);
        }
    }else{
        let att_queue = processReq_queue(mems_data[2][1], 1);
        
        if(att_queue.length > 0){
            req_queue[0] = 1;
            att_queue[0][0][0][0][1][2] = att_opts[1][2];
            attendance_processor(att_queue[0], att_queue[1]);
        }else{
            req_queue[0] = 0;
        }
    }
}

const composeAtt_sheets = (selection=[], showBy_activeness=0) => {
    let prime_controls = page_elem_selectors().page+' div#mems-top div#prime-controls-';

    let range_mode = $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div select#mode').val();
	if(selection.length == 0 && range_mode == 0){
        selection = att_opts[2][1];
    }
    // console.log("Did we not come here?..");

        
    mems_options(mems_data[2][1], [1, 1]); //
    $(prime_controls+'3 div#atts.block.disp-opts div#set-2, '+prime_controls+'3 div#atts.block.disp-opts div#set-4').css("display", "inline-block");
    $(page_elem_selectors().page+' div#mems-middle div.block, '+prime_controls+'2 div.block:nth-child(1), '+prime_controls+'3 div#atts.block.disp-opts div#set-1').css("display", "none");
    
    disp_opts[0] = 3;
    state_obj.sel_state[0][0][5][1] = [1, 1];

    let memsData_struct = get_mems_data(state_obj.sel_mems[0], state_obj.sel_mems[1]);
    let html_data = compose_mem_profiles([0, memsData_struct.length], memsData_struct, disp_opts[1], 0, ["", true]);
    let active_stateStruct = "<span class='mem-active-state'></span><span class='mem-active-state'></span><span class='mem-active-state'></span><span class='mem-active-state'></span>";
    // $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3)').css("display", "inline-block").find('div#down').html(html_data);
    $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3)').css("display", "inline-block").html(html_data);

    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-state').html(active_stateStruct);
    
    if(selection.length > 0){
    let first_item = selection[0];
    let att_data = getSess_col(first_item[0][0], first_item[0][1][0]);

    // $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) div#down ul#wrap-list li.mem-row').each(function(){
    $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) ul#wrap-list li.mem-row').each(function(){
        data_progress_processor($(this).find('div.profile-pic div.data-progress-bar'));
        $(this).find('div.mem-right').html("<div class='activity-indicator activity'>"+active_stateStruct+"</div><div class='activity-data activity'></div>");
        
        let mem_id = $(this).attr('id');
        for(let i=1; i<att_data[1].length; i++){
            let this_mem = att_data[1][i];
            if(this_mem[0] == mem_id){
                let mem_sess_data = this_mem[1][att_data[2][1][0]];
                let active_state = 1;
                if(mem_sess_data[0][1] == 2){
                    active_state = 2;
                }
                if(mem_sess_data[0][1] == 3){
                    active_state = 3;
                }
                if(mem_sess_data[0][1] == 0){
                    active_state = 4;
                }
                $(this).closest('li.mem-row').attr('as', active_state);
                $(this).find('div.mem-right div.activity-indicator span.mem-active-state').removeClass('selected');
                $(this).find('div.mem-right div.activity-indicator span.mem-active-state:nth-child('+active_state+')').addClass('selected');

                /* if(showBy_activeness > 0 && showBy_activeness != active_state){
                    $(this).closest('li.mem-row').addClass('hide');
                } */
            }
        }
        
        $(this).find('div.mem-right div.activity-data').empty();
        let sheet_struct = "";
        for(let i=0; i<selection.length; i++){
            att_data = getSess_col(selection[i][0][0], selection[i][0][1][0]);
            let sess_i = [[], []];
            // console.log(att_data[1][0][1]);
            for(let j=0; j<att_data[1][0][1].length; j++){
                if(selection[i][0][1].includes(att_data[1][0][1][j][2][1])){
                    sess_i[1][sess_i[1].length] = j;
                }
            }
            sess_i[1] = rearrangeInt_arr(sess_i[1], false);
            /* for(let j=0; j<sess_i[1].length; j++){
                sess_i[0][sess_i[0].length] = att_data[1][0][1].length - sess_i[1][j];
            } */
            sess_i[0] = getSess_countArr(sess_i[1], att_data[1][0][1].length);
            
            let mem_id = $(this).attr('id');

            let ul_list = '';
            
            ul_list += "<div id='"+att_data[2][0][1]+"' class='column' dt='"+att_data[1][0][0]+"'>";
            // ul_list += "<div id='"+att_data[2][0][1]+"' class='column"+(i == 2 ? " selected" : "")+"' dt='"+att_data[1][0][0]+"'>";
                ul_list += "<strong class='att-date'>"+att_data[1][0][0]+"</strong>";
                ul_list += "<ul class='att-sess'>";
                for(let j=1; j<att_data[1].length; j++){
                    let this_mem = att_data[1][j];
                    if(this_mem[0] == mem_id){
                        for(let k=0; k<sess_i[0].length; k++){
                            let each_sess = att_data[1][0][1][sess_i[1][k]];
                            let mem_sess_data = this_mem[1][sess_i[1][k]];
                            ul_list += "<li id='"+each_sess[2][1]+"' class='session'>";
                                ul_list += "<span class='sess'>Sess: "+sess_i[0][k]+"</span>";
                                ul_list += "<span style='background-color: ";
                                ul_list += (each_sess[1] == 0) ? "#ffebcc" : "#fff"; // Saved
                                ul_list += "; color: ";
                                ul_list += (mem_sess_data[0][0] == 1) ? "green" : "red";
                                ul_list += ";border: 1px solid ";
                                ul_list += (each_sess[0][1] == 1) ? "green" : "#eee"; // Tracked
                                ul_list += ";'>";
                                ul_list += (mem_sess_data[0][0] == 1) ? "&#x2713;" : "&#x2715;";
                                ul_list += "</span>";
                            ul_list += "</li>";
                        }
                    }
                }
                ul_list += "<br style='clear: both;' />";
                ul_list += "</ul>";
                // ul_list += "<div class='info-wrapper' style='display: none;'>";
                ul_list += "<div class='info-wrapper'>";
                    // ul_list += "<a href='#'>View Info</a>";
                    // ul_list += "<a href='#' class='one'>"+(i == 2 ? "View Info" : "")+"</a>";
                ul_list += "</div>";
            ul_list += "</div>";
            sheet_struct += ul_list;
            // $(this).find('div.mem-right div.activity-data').append(ul_list);
        }
        // console.log($(this).closest('ul#wrap-list').height());
        $(this).find('div.mem-right div.activity-data').html(sheet_struct);
        $(this).closest('div.block').animate( {height: $(this).closest('ul#wrap-list').height()+'px'}, '200' );
    });

    // COLUMN    
    // $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) div#down ul#wrap-list li.mem-row div.mem-right div.activity-data div.column strong.att-date').click(function(event){
    $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) ul#wrap-list li.mem-row div.mem-right div.activity-data div.column strong.att-date').click(function(event){
        event.preventDefault();
        event.stopImmediatePropagation();
        
        let selCol_id = $(this).closest('div.column').attr('id');
        let highlight = ($(this).closest('div.column').is('.selected')) ? false : true;
        $(this).closest('ul#wrap-list').find('li.mem-row').each(function(){
            $(this).find('div.mem-right div.activity-data div.column').each(function(){
                let each_dateCol = $(this).attr('id');
                let info = $(this).find('div.info-wrapper');
                if(highlight){
                    if(selCol_id == each_dateCol){
                        $(this).addClass('selected');
                        $(this).find('ul.att-sess li.session span.sess').addClass('on');

                        // info.css('display', 'block');
                        // info.addClass('selected').find('a').css('display', 'block');
                        // info.addClass('selected');
                        info.addClass('selected').html("<a href='#'>View Info</a>");
                    }else{
                        $(this).removeClass('selected');
                        $(this).find('ul.att-sess li.session span.sess').removeClass('on');
                        $(this).find('ul.att-sess li.session span.sess').removeClass('selected');
                        $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence').css('display', 'none');

                        if(!$(this).closest('li.mem-row').is('.selected')){
                            // info.css('display', 'none');
                            // info.removeClass('selected').find('a').css('display', 'none');
                            // info.removeClass('selected');
                            info.removeClass('selected').empty();
                        }
                    }
                }else{
                    if(selCol_id == each_dateCol){
                        $(this).removeClass('selected');
                        $(this).find('ul.att-sess li.session span.sess').removeClass('on');
                        $(this).find('ul.att-sess li.session span.sess').removeClass('selected');
                        $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence').css('display', 'none');

                        if(!$(this).closest('li.mem-row').is('.selected')){
                            // info.css('display', 'none');
                            // info.removeClass('selected').find('a').css('display', 'none');
                            // info.removeClass('selected');
                            info.removeClass('selected').empty();
                        }
                    }
                }
            });
        });
        viewSheet_info();
    });
    
    // ROW
	// $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) div#down ul#wrap-list li.mem-row div.mem-left div.profile-nav a:nth-child(1)').click(function(event){
	$(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) ul#wrap-list li.mem-row div.mem-left div.profile-nav a:nth-child(1)').click(function(event){
        event.preventDefault();
        event.stopImmediatePropagation();
        
        let sel_row = $(this).closest('li.mem-row');
        let info = false;
        if(sel_row.is('.selected')){
            sel_row.removeClass('selected');
        }else{
            $(this).closest('ul#wrap-list').find('li.mem-row').removeClass('selected');
            sel_row.addClass('selected');
            info = true;
        }
        $(this).closest('ul#wrap-list').find('li.mem-row').each(function(){
            let each_id = $(this).attr('id');
            $(this).find('div.mem-right div.activity-data div.column').each(function(){
                if(info && sel_row.attr('id') == each_id){
                    // $(this).find('div.info-wrapper').css('display', 'block');
                    // $(this).find('div.info-wrapper').addClass('selected').find('a').css('display', 'block');
                    // $(this).find('div.info-wrapper').addClass('selected');
                    $(this).find('div.info-wrapper').addClass('selected').html("<a href='#'>View Info</a>");
                }else{
                    if(!$(this).is('.selected')){
                        // $(this).find('div.info-wrapper').css('display', 'none');
                        // $(this).find('div.info-wrapper').removeClass('selected').find('a').css('display', 'none');
                        // $(this).find('div.info-wrapper').removeClass('selected');
                        $(this).find('div.info-wrapper').removeClass('selected').empty();
                    }
                }
            });
            viewSheet_info();
        });
        
        return false;
    });
    
    const viewSheet_info = () => {
        selectSess();
        // $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) div#down ul#wrap-list li.mem-row div.mem-right div.activity-data div.column div.info-wrapper a').click(function(event){
        $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) ul#wrap-list li.mem-row div.mem-right div.activity-data div.column div.info-wrapper a').click(function(event){
            event.preventDefault();
            event.stopImmediatePropagation();
            
            let getUL_wl = $(this).closest('ul#wrap-list');
            let sel_row = $(this).closest('li.mem-row');
            let getCol = $(this).closest('div.column');
            let sel_dateCol = getCol.attr('id');
            let day_date = getCol.attr('dt');
            let intersect = [0, 0];
            // Row
            getUL_wl.find('li.mem-row').each(function(){
                let each_id = $(this).attr('id');
                if(sel_row.attr('id') != each_id){
                    $(this).removeClass('selected');
                }
                
                // Column
                $(this).find('div.mem-right div.activity-data div.column').removeClass('selected');
                // $(this).find('div.mem-right div.activity-data div.column div.info-wrapper').css('display', 'none');
                $(this).find('div.mem-right div.activity-data div.column div.info-wrapper').removeClass('selected').empty();
                $(this).find('div.mem-right div.activity-data div.column').each(function(){
                    if(sel_dateCol == $(this).attr('id') && !$(this).is('.selected')){
                        $(this).addClass('selected');
                        // $(this).find('div.info-wrapper').css('display', 'block');
                        // $(this).find('div.info-wrapper').addClass('selected').find('a').css('display', 'block');
                        // $(this).find('div.info-wrapper').addClass('selected');

                        $(this).find('div.info-wrapper').addClass('selected').html("<a href='#'>View Info</a>");
                    }
                });
            });
            if(!sel_row.is('.selected')){
                sel_row.addClass('selected');
            }
            sel_row.each(function(){
                // $(this).find('div.info-wrapper').css('display', 'block');
                // $(this).find('div.info-wrapper').addClass('selected').find('a').css('display', 'block');
                // $(this).find('div.info-wrapper').addClass('selected');

                $(this).find('div.info-wrapper').addClass('selected').html("<a href='#'>View Info</a>");
                viewSheet_info();
            });
            if(sel_row.is('.selected')){
                intersect[0] = 1;
            }
            if(sel_row.find('div.mem-right div.activity-data div.column').is('.selected')){
                intersect[1] = 1;
            }
    
            att_data = getSess_col(day_date);
            let sel_day = att_data[0][0][att_data[2][0][1]];
            let info_table = "<ul class='info-sect'><li>GROUP</li><li><span>Selected Group:</span><span>"+state_obj.sel_state[0][0][4]+"; Has "+state_obj.sel_mems[1].length+" members;</span></li></ul>";
    
            info_table += "<ul class='info-sect'><li>SELECTED COLUMN</li><li><span>Selected Date:</span><span>"+sel_day[0][0]+"; Has "+sel_day[0][1].length+" sessions; Session Tracking: ";
            let tracking = [0, 0];
            sel_day[0][1].map(each_sess => {
                if(each_sess[0][1] == 1){
                    tracking[0] += 1;
                }
                if(each_sess[0][1] == 0){
                    tracking[1] += 1;
                }
            });
            info_table += "[Tracked "+tracking[0]+" Untracked "+tracking[1]+"];</span></li>";
            let sess_on = [false, 0, [[], 0], [0, 0]];
            // if(getCol.is('.selected')){
                getCol.find('ul.att-sess li.session').each(function(){
                    if(!$(this).find('span.sess').is('.on')){
                        $(this).find('span.sess').addClass('on');
                    }
                    if($(this).find('span.sess.on').is('.selected')){
                        sess_on[0] = true;
                        sess_on[1] = $(this).attr('id');
                    }
                });
                if(sess_on[0]){
                    let thisAtt_data = getSess_col(sel_dateCol, sess_on[1]);
                    getUL_wl.find('li.mem-row').each(function(){
                        let each_mem_id = $(this).attr('id');
                        $(this).find('div.mem-right div.activity-data div.column').each(function(){
                            if(sel_dateCol == $(this).attr('id')){
                                $(this).find('ul.att-sess li.session').each(function(){
                                    if($(this).attr('id') == sess_on[1]){
                                        for(let i=1; i<thisAtt_data[1].length; i++){
                                            if(thisAtt_data[1][i][0] == each_mem_id){
                                                for(let j=0; j<thisAtt_data[1][i][1].length; j++){
                                                    if(thisAtt_data[1][i][1][j][1] == sess_on[1]){
                                                        if(thisAtt_data[1][i][1][j][0][0] == 1){
                                                            sess_on[3][0] += 1;
                                                        }else{
                                                            sess_on[3][1] += 1;
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                });
                            }
                        });
                    });
                    for(let i=0; i<thisAtt_data[1][0][1].length; i++){
                        if(thisAtt_data[1][0][1][i][2][1] == sess_on[1]){
                            sess_on[2][0] = thisAtt_data[1][0][1][i];
                            sess_on[2][1] = i;
                            // console.log(thisAtt_data[1][0][1][i]);
                        }
                    }
                    info_table += "<li><span>Selected Session:</span><span>Number "+(getSess_count(sess_on[2][1], thisAtt_data[1][0][1].length))+"; Being Tracked: "+(sess_on[2][0][0][1] == 1 ? "Yes" : "No")+"; Presentees: "+sess_on[3][0]+"; Absentees "+sess_on[3][1]+"; Subject: <strong>\""+sess_on[2][0][0][0]+"\"</strong>; Note: <strong>\"Note Here..\"</strong>; Current Saved Progress: "+(sess_on[2][0][1] == 1 ? "Saved" : "Unsaved")+";</span></li>";
                }
            // }
            info_table += "</ul>";
            selectSess();
            
            let memsData_struct = get_mems_data(state_obj.sel_mems[0], [sel_row.attr('id')]);
            let presence = [[sel_day[0][1].length, ""], [0, 0]];
            selection.map(att => {
                let getDay_1 = parseInt(att[0][0].split('-')[2]);
                att_data[0][0].map(all_att => {
                    let getDay_2 = parseInt(all_att[0][0].split('-')[2]);
                    if(getDay_1 == getDay_2){ // On Day
                        for(let i=1; i<all_att.length; i++){
                            if(all_att[i][0] == sel_row.attr('id')){ // On mem id
                                all_att[i][1].map(mem_sess_data => {
                                    // let get_att_data = getSess_col(all_att[0][0], att[0][1][j]);
                                    if(att[0][1].includes(mem_sess_data[1]) && mem_sess_data[0][0] == 1){ // Present
                                        presence[1][0] += 1;
                                    }
                                    if(att[0][1].includes(mem_sess_data[1]) && mem_sess_data[0][0] == 0){ // Absent
                                        presence[1][1] += 1;
                                    }
                                });
                            }
                        }
                    }
                });
                if(parseInt(sel_day[0][0].split('-')[2]) == getDay_1){
                    for(let i=1; i<sel_day.length; i++){
                        let mem = sel_day[i];
                        if(mem[0] == sel_row.attr('id')){ // On mem id
                            for(let j=0; j<att[0][1].length; j++){
                                let get_att_data = getSess_col(sel_day[0][0], att[0][1][j]);
                                presence[0][1] += "Session "+(get_att_data[2][1][0]+1)+": ";
                                if(mem[1][get_att_data[2][1][0]][0][0] == 1){ // Present
                                    presence[0][1] += " Present <strong>[ &#x2713; ]</strong>; ";
                                }else{
                                    presence[0][1] += " Absent <strong>[ &#x2715; ]</strong>; ";
                                }
                            }
                        }
                    }
                }
            });
            info_table += "<ul class='info-sect'><li>SELECTED ROW</li><li><span>Member:</span><span>"+memsData_struct[0][0].name[0]+" <strong>["+memsData_struct[0][0].id+"]</strong> </span></li><li><span>Showing:</span><span>"+selection.length+" days</span></li><li><span>Sessions:</span><span>Total: "+(presence[1][0] + presence[1][1])+"; Present [&#x2713;]: "+presence[1][0]+" times; Absent [&#x2715;]: "+presence[1][1]+" times;</span></li>";
            if(sess_on[0]){
                let thisAtt_data = getSess_col(sel_dateCol, sess_on[1]);
                sess_on[3] = [0, 0];
                for(let i=1; i<thisAtt_data[1].length; i++){
                    if(thisAtt_data[1][i][0] == sel_row.attr('id')){
                        for(let j=0; j<thisAtt_data[1][i][1].length; j++){
                            if(thisAtt_data[1][i][1][j][1] == sess_on[1]){
                                if(thisAtt_data[1][i][1][j][0][0] == 1){
                                    sess_on[3][0] += 1;
                                }
                            }
                        }
                    }
                }
                info_table += "<li><span>Selected Session:</span><span>Member was "+(sess_on[3][0] == 1 ? "Present [&#x2713;]" : "Absent [&#x2715;]")+"</span></li></ul>";
            }
            
            if(!intersect.includes(0)){
                info_table += "<ul class='info-sect'><li>SELECTED CELL</li><li><span>Presence:</span><span>"+presence[0][1]+"</span></li></ul>";
            }
            
            let info_struct = "<div id='info-wrapper'>"+info_table+"</div>";
            $('div#screen-overlay-2').css("display", "block").find('div#overlay-body').html(info_struct);
            // $('div#screen-overlay-2 div#overlay-body').css( {padding: '0 50px'} );
            // $('div#screen-overlay-2 div#overlay-body div#info-wrapper').css( {backgroundColor: '#fff', marginTop: '150px', padding: '50px', fontSize: '1.2em'} ).find('ul.info-sect').css( {margin: '20px 0'} ).find('li').css( {padding: '10px', border: '1px solid #ccc'} ).find('span').css( {display: 'inline-block', padding: '10px', border: '1px solid #ccc'} );
            $('div#screen-overlay-2 div#overlay-body div#info-wrapper ul.info-sect').css( {margin: '20px 0'} ).find('li').css( {padding: '10px', border: '1px solid #ccc'} ).find('span').css( {display: 'inline-block', padding: '10px', border: '1px solid #ccc'} );
            
            $('div#screen-overlay-2 div#overlay-body div#info-wrapper ul.info-sect').each(function(){
                $(this).find('li:first').css( {backgroundColor: 'blanchedalmond'} );
                $(this).find('li span:first').css( {width: '250px'} );
                $(this).find('li span:last').css( {width: 'auto'} );
            });
    
            return false;
        });
    }
    const selectSess = () => {
        // $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) div#down ul#wrap-list li.mem-row div.mem-right div.activity-data div.column ul.att-sess li.session span.sess.on').click(function(event){
        $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) ul#wrap-list li.mem-row div.mem-right div.activity-data div.column ul.att-sess li.session span.sess.on').click(function(event){
            event.preventDefault();
            event.stopImmediatePropagation();
            
            let getUL = $(this).closest('ul#wrap-list');
            let selCol_id = $(this).closest('div.column').attr('id');
            let selSess_id = $(this).closest('li.session').attr('id');
            getUL.find('li.mem-row').each(function(){
                let each_id = $(this).attr('id');
                $(this).find('div.mem-right div.activity-data div.column').each(function(){
                    if(selCol_id == $(this).attr('id')){
                        $(this).find('ul.att-sess li.session').each(function(){
                            if(selSess_id == $(this).attr('id')){
                                if(!$(this).find('span.sess.on').is('.selected')){
                                    $(this).find('span.sess.on').addClass('selected');
                                    
                                    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence').css('display', 'inline-block');
                                }else{
                                    // console.log($(this).attr('id'));
                                    $(this).find('span.sess.on').removeClass('selected');

                                    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence').css('display', 'none');
                                }
                            }else{
                                $(this).find('span.sess.on').removeClass('selected');
                                
                                $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence').css('display', 'none');
                            }
                        });
                    }else{
                        $(this).find('ul.att-sess li.session span.sess.on').removeClass('selected');
                        
                        $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence').css('display', 'none');
                    }
                });
            });

            $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-presence strong').click(function(event){
                event.preventDefault();
                event.stopImmediatePropagation();
                
                getUL.find('li.mem-row').each(function(){
                    $(this).css('display', 'block')
                });

                let this_att_data = [];
                if(!$(this).is('.selected')){
                    $(this).closest('div#activity-presence').find('strong').removeClass('selected');
                    $(this).addClass('selected');

                    for(let i=1; i<att_data[1].length; i++){
                        for(let j=0; j<att_data[1][i][1].length; j++){
                            if(att_data[1][i][1][j][1] == selSess_id){
                                if($(this).index() == 0 && att_data[1][i][1][j][0][0] == 1){
                                    // this_att_data[this_att_data.length] = att_data[1][i];
                                    this_att_data[this_att_data.length] = att_data[1][i][0];
                                }
                                if($(this).index() == 1 && att_data[1][i][1][j][0][0] == 0){
                                    // this_att_data[this_att_data.length] = att_data[1][i];
                                    this_att_data[this_att_data.length] = att_data[1][i][0];
                                }
                            }
                        }
                    }
                    getUL.find('li.mem-row').each(function(){
                        let each_mem_id = parseInt($(this).attr('id'));
                        // console.log(each_mem_id);
                        if(!this_att_data.includes(each_mem_id)){
                            $(this).css('display', 'none')
                        }
                    });
                }else{
                    $(this).closest('div#activity-presence').find('strong').removeClass('selected');
                    // $(this).removeClass('selected');
                }
            });
        });
    }

    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div select#mode').change(function(){
        let wrapper = $(this).closest('div#set-4');
        wrapper.find('ul').css('display', 'none');
        if($(this).val() == 1){
            wrapper.find('ul').css('display', 'inline-block');
            
            let num_mnth = parseInt(wrapper.find('ul li#one input').val());
            var suffix = (num_mnth > 1) ? "s" : "";
            wrapper.find('ul li#one span').text('Month'+suffix);
            
            // composeAtt_sheets(range_inits[3]);
            composeAtt_sheets(process_attMonthRange(att_data));
        }else{
            composeAtt_sheets();
        }
    });
    
    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div a.open').click(function(e){
        e.preventDefault();
        e.stopImmediatePropagation();
			
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 input').attr("disabled", false);
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 div.4-all').css("display", "none");
        $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span.4-all').css("display", "inline-block");

        disp_opts[0] = 0;
        state_obj.sel_state[0][0][5][1] = [1, 1];
        migrantGrps(mems_data[2][1]);
    
        mems_options(mems_data[2][1], [1, 0]); // Show / Hide for Atts
        
        prev_next(att_data, $(prime_controls+'3 div#atts.block.disp-opts div#set-3 span#att-prev-next'), 1);
        
        openAtt_Page(att_data[1][0][0], att_data);
    });
    
    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-state span').click(function(e){
        let showBy_activeness = 0;
        if(!$(this).is('.selected')){
            $(prime_controls+'3 div#atts.block.disp-opts div#set-4 div div#activity-state span').removeClass('selected');
            $(this).addClass('selected');

            let as = $(this).index()+1;
            if(as == 1){
                showBy_activeness = 1;
            }
            if(as == 2){
                showBy_activeness = 2;
            }
            if(as == 3){
                showBy_activeness = 3;
            }
            if(as == 4){
                showBy_activeness = 4;
            }
        }else{
            $(this).removeClass('selected');
        }
        
            // console.log(showBy_activeness);
            // $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) div#down ul#wrap-list li.mem-row').each(function(){
            $(page_elem_selectors().page+' div#mems-middle div.block:nth-child(3) ul#wrap-list li.mem-row').each(function(){
            if(showBy_activeness > 0){
                if($(this).attr('as') != showBy_activeness){
                    $(this).addClass('hide');
                }else{
                    $(this).removeClass('hide');
                }
            }else{
                $(this).removeClass('hide');
            }
        });
        // composeAtt_sheets(process_attMonthRange(att_data), showBy_activeness);
    });
    
    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 ul li#one input').change(function(e){
        e.preventDefault();
        e.stopImmediatePropagation();
        
        let num_mnth = parseInt($(this).val());
        var suffix = (num_mnth > 1) ? "s" : "";
        $(this).closest('ul').find('li#one span').text('Month'+suffix);
    });

    $(prime_controls+'3 div#atts.block.disp-opts div#set-4 ul li#two a').click(function(e){
        e.preventDefault();
        e.stopImmediatePropagation();
        
        composeAtt_sheets(process_attMonthRange(att_data));

        return false;
    });
    }

    const process_attMonthRange = att_data => {
        let wrapper = $(prime_controls+'3 div#atts.block.disp-opts div#set-4 ul');

        let num_mnth = parseInt(wrapper.find('li#one input').val());
        let sel_yr = parseInt(wrapper.find('li#two select#two').val());
        let sel_mnth = parseInt(wrapper.find('li#two select#one').val());
        
        let range_inits = [[[], []], [], []];
        for(let i=0; i<num_mnth; i++){ // Num of months
            range_inits[0][0][range_inits[0][0].length] = [sel_yr, sel_mnth];
            sel_mnth -= 1; // Sel Month
            if(sel_mnth == 0){
                sel_yr -= 1; // Sel Year
                sel_mnth = 12; // Sel Month
            }
        }
        
        // Filter out duplicates
        for(let i=0; i<range_inits[0][0].length; i++){
            if(range_inits[0][1].length == 0){
                range_inits[0][1][range_inits[0][1].length] = [range_inits[0][0][i][0], [range_inits[0][0][i][1]]]; // Year
                i = 0;
            }else{
                let get_yr = true;
                for(let j=0; j<range_inits[0][1].length; j++){
                    if(range_inits[0][1][j][0] == range_inits[0][0][i][0]){
                        if(!range_inits[0][1][j][1].includes(range_inits[0][0][i][1])){
                            range_inits[0][1][j][1][range_inits[0][1][j][1].length] = range_inits[0][0][i][1]; // Month
                        }
                        get_yr = false;
                    }
                }
                if(get_yr){
                    range_inits[0][1][range_inits[0][1].length] = [range_inits[0][0][i][0], [range_inits[0][0][i][1]]]; // Year
                    i = 0;
                }
            }
        }
        range_inits[0][1] = reverse_arr(range_inits[0][1]); // Takes from most recent.Reverse to most oldest.

        let years = ["", []];
        att_data[0][0].map(each_day => {
            let date_split = each_day[0][0].split('-');
            let get_yr = parseInt(date_split[0]);
            let get_mnth = parseInt(date_split[1]);
            if(!years[1].includes(get_yr)){
                years[1][years[1].length] = get_yr;
                years[0] += "<option value="+get_yr+">"+get_yr+"</option>";
            }
            
                // console.log("++++++++++++++++++++");
            range_inits[0][1].map(get_range => {
                if(get_range[0] == get_yr){
                    get_range[1].map(mnth => {
                        if(mnth == get_mnth){
                            range_inits[1][range_inits[1].length] = each_day;
                        }
                    });
                }
            });
        });
        wrapper.find('ul li#two select#two').html(years[0]);
        if(years[1].length == 0){
            wrapper.find('ul li#two select#one').css('display', 'none');
            wrapper.find('ul li#two a').css('display', 'none');
        }

        range_inits[1] = reverse_arr(range_inits[1]); // Takes from most recent.Reverse to most oldest.
        range_inits[1].map(each_day => {
            let len = range_inits[2].length;
            range_inits[2][len] = [[each_day[0][0], []], 0];
            each_day[0][1].map(each_sess => {
                range_inits[2][len][0][1][range_inits[2][len][0][1].length] = each_sess[2][1];
            });
        });
        // console.log(range_inits[2]);
        return att_reOrderSelections(range_inits[2]);
    }
}

const getSess_countArr = (i_arr, arr_len) => {
    let c_arr = [];
    for(let j=0; j<i_arr.length; j++){
        c_arr[c_arr.length] = getSess_count(i_arr[j], arr_len);
    }

    return c_arr;
}
const getSess_count = (i, len) => len - i;