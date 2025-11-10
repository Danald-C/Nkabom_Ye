
const elem_sel = page_elem_selectors();
state_obj = getState_obj();
let prime_controls = elem_sel.page+' div#mems-top div#prime-controls-';
$(prime_controls+'1 div.block select#mode').val(0);

if(curr_page("page_2")){
    $('#page-2 #mem-form-data-lvl-nav input#nxt').click(function(){
        let names = $('#page-2 #mem-form-data-lvl-container .mem-form-data-lvl-sections:nth-child(1) span#data-set-1');
        let f_name = names.find('input:nth-child(1)').val(), o_name = names.find('input:nth-child(2)').val(), l_name = names.find('input:nth-child(3)').val();
        let gender = $('#page-2 #mem-form-data-lvl-container .mem-form-data-lvl-sections:nth-child(1) span#data-set-2 input').val();
        let dob = $('#page-2 #mem-form-data-lvl-container .mem-form-data-lvl-sections:nth-child(1) span#data-set-3 input').val();
        let nationality = $('#page-2 #mem-form-data-lvl-container .mem-form-data-lvl-sections:nth-child(1) span#data-set-4 select').val();
        // console.log("okay, better.."+f_name+", "+o_name+", "+l_name+", "+gender+", "+dob+", "+nationality);
        mems_processor([[f_name, o_name, l_name, gender, dob, nationality], [0, 0]], "mems-1");
    });
    // FORM VALIDATION:
    // ENSURE CONTACT ISN'T EMPTY (IN THE NEW GET BY VALUE; IN THE UPDATE GET BY ATTR EG. ALT="CONTACT")
    
    
    let path_mems = prime_controls+'3 div#mems.block.disp-opts';
    $(prime_controls+'1 div.block select#mode').change(function(){
        $(this).closest('div#mems-top').find('div#prime-controls-2 div.block').css("display", "none")
        
        let path_grps = state_obj.grp_existing(2)+' div.group-header';
        let path = state_obj.grp_existing(0)+' div#prime-controls-2 div.block:nth-child(1)';
        // let top_opts = 1;
        
        if($(this).val() == 1){ // Group
            $(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state, '+path_mems+' *').css("display", "none");
            $(path_mems+' div#arrow').css("display", "inline-block")
            
            $(state_obj.grp_existing(0)+' div#prime-controls-2 div.block:nth-child(1) select#type-1-0-0').val(state_obj.sel_state[0][0][1]); // Always ensure last selection is selected.
            // top_opts = 2;
            $(this).closest('div#mems-top').find('div#prime-controls-2 div.block:nth-child(1)').css("display", "block")
        }else{ // Main
            $(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state').css("display", "inline-block")
        }
        state_obj = loadGrps(state_obj, mems_data[2][1]);
    });

    mems_options(mems_data[2][1], [0, 5]);
    mems_data[2][0] = false;
    $(page_elem_selectors().page+' div#mems-middle div.block:first').addClass('mems-list');
    mems_processor([[[0, 0, 0], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "mems");
    
    // pagination();
    
    // Mems Type
    $(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state.one span:nth-child(1) select').change(function(){
        start_end = [0, 0+10];
        // console.log("Here..");
        // let natives = $(this).closest('#mems-top').find('div.mems-disp-state.three select').val();
        disp_opts[2][0] = parseInt($(this).closest('#mems-top').find('div.mems-disp-state.three select').val())+1;
        let disp_type = Number($(this).val())+1;

        // mems_processor([[[disp_type], [0, natives]], [1, 2]], "mems"); // Group Options
        disp_opts[1][0] = $(this).val();
        disp_opts[1][1] = mems_data[0][2][1][disp_opts[1][0]];
        // mems_processor([[[0, 0, 0], [1, disp_opts[1]], [0, disp_opts[2][0]]], [0, 0]], "mems"); // Group Options
        mems_processor([[[0, 0, 0], [[1, disp_opts[1]], disp_opts[2]]], [0, 0]], "mems"); // Group Options
    });
    // Mems Color State
    $(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state div a').click(function(){
        start_end = [0, 0+10];
        // let natives = $(this).closest('div.block').find('div.mems-disp-state:nth-child(3) span:nth-child(1) select').val();
        disp_opts[2][0] = parseInt($(this).closest('div.block').find('div.mems-disp-state:nth-child(3) span:nth-child(1) select').val())+1;
        
        let val = 1;
        if($(this).hasClass('selected')){
            val = 0;
        }
        // mems_processor([[[$(this).closest('div').index()+1, $(this).index(), val], [1, natives]], [1, 2]], "mems");
        // disp_opts[1][0] = $(prime_controls+'1 div.block:nth-child(3) div.mems-disp-state.one span:nth-child(1) select').val();
        disp_opts[1][0] = $(this).closest('div').index();
        disp_opts[1][1][$(this).index()] = val;
        // mems_processor([[[0, 0, 0], [1, disp_opts[1]], [1, disp_opts[2][0]]], [0, 0]], "mems");
        mems_processor([[[0, 0, 0], [[1, disp_opts[1]], disp_opts[2]]], [0, 0]], "mems");
        
        return false;
    });
    
    // Natives
    $('div.mems-disp-state.three span:nth-child(1) select').change(function(){
        mems_data[1] = []; // Clear Sel Mems

        // console.log("Okay, it was here..");
        // natives = $(this).val();
        disp_opts[2][0] = parseInt($(this).val())+1;
        // mems_processor([[[0, 0, 0], [0, disp_opts[1]], [1, disp_opts[2][0]]], [0, 0]], "mems");
        mems_processor([[[0, 0, 0], [[0, disp_opts[1]], disp_opts[2]]], [0, 0]], "mems");
    });
    


    $('.page-wrapper #page-main #page-body #crop-img input[type=submit]').click(function() {
        let size_fields = $('.page-wrapper #page-main #page-body #crop-img');
        var x1 = size_fields.find("input[type=hidden]#x1-2").val();
        var y1 = size_fields.find("input[type=hidden]#y1-2").val();
        var x2 = size_fields.find("input[type=hidden]#x2-2").val();
        var y2 = size_fields.find("input[type=hidden]#y2-2").val();
        var w = size_fields.find("input[type=hidden]#w-2").val();
        var h = size_fields.find("input[type=hidden]#h-2").val();
        if(x1=="" || y1=="" || x2=="" || y2=="" || w=="" || h==""){
            alert("You must make a selection first");
            return false;
        }else{
            return true;
        }
    });
    // aspectRatio, maxWidth, maxHeight should all be dynamically set by php. Later, find a way to fix that.
    let new_size = 150, selection_size = 300;
    // console.log($('.page-wrapper #page-main #page-body div#large_image').attr("imgsel"));
    if($('.page-wrapper #page-main #page-body div#large_image').attr("imgsel") == 1){ // imgAreaSelect placed here for causing interference on jQuery.
        $('.page-wrapper #page-main #page-body div#large_image img').imgAreaSelect( { aspectRatio: '1:'+(new_size/new_size), maxWidth: selection_size, maxHeight: selection_size, onSelectChange: make_selection } );
    }
    function make_selection(image, selection){
        let sel_img = $('.page-wrapper #page-main #page-body div#large_image img');
        var scaleX = new_size / selection.width;
        // var scaleX = 100 / selection.width;
        var scaleY = new_size / selection.height;
        
        let sel_size = 100;
        let x = [selection.x1-sel_size, selection.x2-sel_size], y = [selection.y1-sel_size, selection.y2-sel_size], size = [selection.width+sel_size, selection.height+sel_size];
        var scaleX_1 = new_size / size[0];
        var scaleY_1 = new_size / size[1];
        
        let orig_size = [Number($('.page-wrapper #page-main #page-body div#large_image span').attr('wt')), Number($('.page-wrapper #page-main #page-body div#large_image span').attr('ht'))];
        
        // Project your new selection
        $('.page-wrapper #page-main #page-body div#img-selection div#img-selection-medium img').css(
            { width: Math.round(scaleX_1 * sel_img.width())+'px', height: Math.round(scaleY_1 * sel_img.height())+'px', marginLeft: '-'+Math.round(scaleX * x[0])+'px', marginTop: '-'+Math.round(scaleY * y[0])+'px' }
        );
        
        let s_width = Math.round(scaleX * sel_img.width());
        let s_height = Math.round(scaleX * sel_img.height());
        $('.page-wrapper #page-main #page-body div#img-selection div#img-selection-small img').css(
            { width: s_width+'px', height: s_height+'px', marginLeft: '-'+Math.round(scaleX * selection.x1)+'px', marginTop: '-'+Math.round(scaleY * selection.y1)+'px' }
        );
        
        let final_width = Math.round((orig_size[0]/sel_img.width())*selection_size);
        let final_height = Math.round((orig_size[1]/sel_img.height())*selection_size);
        let final_x1 = Math.round((final_width/selection_size)*selection.x1)
        let final_y1 = Math.round((final_height/selection_size)*selection.y1)
        
        // Get the Selection on all axes (X&Y) from imgAreaSelect() & fill their respective input (hidden) fields
        
        // Medium Size
        let size_fields = $('.page-wrapper #page-main #page-body #crop-img');
        size_fields.find("input[type=hidden]#x1-1").val(final_x1-sel_size);
        size_fields.find("input[type=hidden]#y1-1").val(final_y1-sel_size);
        size_fields.find("input[type=hidden]#x2-1").val(x[1]);
        size_fields.find("input[type=hidden]#y2-1").val(y[1]);
        size_fields.find("input[type=hidden]#w-1").val(final_width+250);
        size_fields.find("input[type=hidden]#h-1").val(final_height+200);
        
        // Small Size
        size_fields.find("input[type=hidden]#x1-2").val(final_x1); // The bigger the size/value the more the left moves to the right
        size_fields.find("input[type=hidden]#y1-2").val(final_y1); // The bigger the size/value the more the top moves to the bottom
        size_fields.find("input[type=hidden]#x2-2").val(selection.x2);
        size_fields.find("input[type=hidden]#y2-2").val(selection.y2);
        size_fields.find("input[type=hidden]#w-2").val(final_width); // The bigger the size/value the wider (width)
        size_fields.find("input[type=hidden]#h-2").val(final_height); // The bigger the size/value the longer (height)
    }
}