// import { newDisp_default  } from './groups-utils.js';


$(function(){
    const elem_sel = page_elem_selectors();
    let path = state_obj.grp_existing(2)+' div.group-header';
    // console.log(state_obj)

	if(curr_page("page_4")){
        
        reset_tab(elem_sel.page, [[[1, ""], [2, ""]], 0]);
		group_processor([{}, [0, 0]], "grp-1");
        newDisp_default(state_obj.new, state_obj.grp_new());

        $(elem_sel.page+' div#new-grp div#new-grp-controls a#add-grp').click(function(){
            // let grp_len = state_obj.new.grp_arr.length+1;
            let grp_len = (state_obj.new.grp_arr.length >= 1) ? state_obj.new.grp_arr[state_obj.new.grp_arr.length-1][3]+1 : 1;
            state_obj.new.grp_arr.push(["Section "+grp_len, [], 1, grp_len]);
            
            generate_grps_struct(state_obj.new, state_obj.grp_new());
            // console.log(state_obj.new);
        });
        
        $(elem_sel.page+' div#new-grp div a#clear-sel-grps').click(function(){
            state_obj.new = save_progress(state_obj.new, state_obj.grp_new());
            state_obj.new = save_progress(state_obj.new, state_obj.grp_new(), 2);
            $(this).css("display", "none")
        });
        
        $(elem_sel.page+' div#new-grp div a#save-grp-progress').click(function(){
            console.log(state_obj.new);
            state_obj.new = save_progress(state_obj.new, state_obj.grp_new());
            state_obj.new = save_progress(state_obj.new, state_obj.grp_new(), 1);
        });

        $(elem_sel.page+' div#new-grp input.new-grp-btn').click(function(){
            // Save Progress before Create
            state_obj.new = save_progress(state_obj.new, state_obj.grp_new());
            state_obj.new = save_progress(state_obj.new, state_obj.grp_new(), 1);
            
            let action = ($(this).val() == "Change Now") ? 2 : 1;
            group_processor([state_obj.new, [state_obj.sel_state[0][2][1], action]], "grp-1");
            
            // Reset & Save Progress
            // state_obj.new = newDisp_default(state_obj.new, state_obj.grp_new());
            selLabel_state(state_obj, path);
            // state_obj.sel_state = [[[0, 1, 1], [0, 0, 0], [0, 1], [0, 1]], []]; // Sel state

            // reset_tab(elem_sel.page, 1);
            reset_tab(elem_sel.page, [[[1, "Existing"], [2, "New"]], 0]);
        })

        $(elem_sel.page+' div#groups section:first a').click(function(){
            // Reset & Save Progress
            // $(state_obj.grp_wrapper[2]+' section:first a:nth-child(2)').text('New');
            reset_tab(elem_sel.page, [[[1, ""], [2, ""]], $(this).index()]);
            if($(this).index() == 0){
                // console.log(elem_sel.page+' div#groups');
                // state_obj.sel_state = [[[0, 1, 1], [0, 0, 0], [0, 1], [0, 1]], []]; // Sel state
                // state_obj = loadGrps(state_obj);
                // group_processor([{}, [0, 0]], "grp-1");
                state_obj = loadGrps(state_obj, path);
                // console.log(state_obj.new)
            }else{
                newDisp_default(state_obj.new, state_obj.grp_new());
                state_obj.new = save_progress({
                    label: '',
                    controls: [1, 0, 0],
                    grp_arr: [],
                    sel_grps: []
                }, state_obj.grp_new());
            }
        });
        
        $(path+' a#grp-req').click(function(e){
            // e.preventDefault();
            e.stopImmediatePropagation();
            
            let grp_path = [state_obj.sel_state[0][1], state_obj.sel_state[0][2][1]];
            group_processor([grp_path, [0, 3]], "grp-1");
    
            return false;
        });
    }
});