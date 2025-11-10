
let post_data = [[0, [[[0, 0, 1], [0, 0, 1], [0, 0, 1]], [0, 0, 1]], ["", ["", [], []]]], [[], []], []];
let home_opts = [0, [[0, 0], 0, 0]];

// HOME
if(curr_page("page_1")){
    let feed_page = false;
    window.location.href.split("?")[1].split("&").map(req => {
        if(req.split("=")[0] == "p-action"){
            feed_page = true;
        }
    });
    
    if(feed_page){
        let feed = page_elem_selectors().page+' article#feed';
        let overlay = 'div#screen-overlay-2 div#overlay-body';
        let content = overlay+' div#type-2 div.content';
        
        let post_type = 0; // 0 New; 1 Change

        post_data[0][0] = parseInt($(feed+' section#head select').val());
		$(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+')').css('display', 'block');
        home_processor([[0, post_data[0]], [0, 0]], "feed");

                                                                
        $(feed+' section#head select').change(function(){
            post_data[0][0] = parseInt($(this).val());
            $(feed+' section#body ul').css('display', 'none');
            $(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+')').css('display', 'block');
            // $(content).css('display', 'none');
            // $(content+':nth-child('+(post_data[0][0]+1)+')').css('display', 'block');
            
            if(post_data[0][0] == 1){ // On Labels
                if(post_data[1][post_data[0][0]].length > 0){ // Subsequent requests
                    //
                }else{ // The very first Post request
                    // post_data[0][2][0] =  "";
                    // home_opts[1][0][post_data[0][0]] = 0;
                    // post_data[1][post_data[0][0]] = [];
                }
            }

            if(post_data[1][post_data[0][0]].length > 0){
                let mnth_i = post_data[1][post_data[0][0]].length-1;
                if(post_data[1][post_data[0][0]][mnth_i].length > 0){
                    let grp_i = post_data[1][post_data[0][0]][mnth_i].length-1;
                    if(post_data[1][post_data[0][0]][mnth_i][grp_i][0].length > 0){
                        let post_i = post_data[1][post_data[0][0]][mnth_i][grp_i][0].length-1;
                        post_data[0][2][0] = post_data[1][post_data[0][0]][mnth_i][grp_i][0][post_i][0][0];
                        // console.log("We were here..");
                    }
                }
            }
            if(post_data[2][2].length > 1 && post_data[1][post_data[0][0]].length == 0){
                // console.log(post_data[0][2][0]);
                // $('div#screen-overlay-2').find('div#overlay-body').html(feed_form());
                // post_data[0][1][post_data[0][0]][0] = $(content+':nth-child(2) select:nth-child(1)').val();
                // prep_label();
                home_processor([[0, post_data[0]], [0, 0]], "feed");
            }
        });

        $(feed+' section#head a').click(function(){
            $('div#screen-overlay-2').css("display", "block").find('div#overlay-body').html(feed_form());
            // let sel_type = parseInt($(overlay+' div#type-1 select').val());
            $(content).css('display', 'none');
            $(content+':nth-child('+(post_data[0][0]+1)+')').css('display', 'block');

            if(post_data[0][0] == 0){
                // ABOVE
                post_data[0][1][post_data[0][0]][0][0] = $(content+' div#above > select').val(); // Above state
                let lvls_num = $(content+' div#above span label:nth-child(2) input').val();
                post_data[0][1][post_data[0][0]][0][1] = ($(content+' div#above span label:nth-child(1) input').prop('checked')) ? 0 : lvls_num; // Lvls up
                post_data[0][1][post_data[0][0]][0][2] = $(content+' div#above label#grp-size select').val(); // Relation type

                // MIDDLE
                post_data[0][1][post_data[0][0]][1][0] = $(content+' div#middle > select').val(); // Above state
                post_data[0][1][post_data[0][0]][1][2] = $(content+' div#middle label#grp-size select').val(); // Relation type
                
                // BELOW
                post_data[0][1][post_data[0][0]][2][0] = $(content+' div#below > select').val(); // Above state
                lvls_num = $(content+' div#below span label:nth-child(2) input').val();
                post_data[0][1][post_data[0][0]][2][1] = ($(content+' div#below span label:nth-child(1) input').prop('checked')) ? 0 : lvls_num; // Lvls up
                post_data[0][1][post_data[0][0]][2][2] = $(content+' div#below label#grp-size select').val(); // Relation type
            }else{ // Label
                post_data[0][1][post_data[0][0]][0] = $(content+':nth-child(2) select:nth-child(1)').val();
                prep_label();
                
                $(content+':nth-child(2) select:nth-child(1)').change(function(e){
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    
                    post_data[0][1][post_data[0][0]][0] = $(this).val();
                    prep_label();
                });
            }

            $(content+' div.sides > select').change(function(){ // State
                if($(this).closest('div.sides').attr('id') == 'above'){
                    post_data[0][1][post_data[0][0]][0][0] = $(this).val();
                }
                if($(this).closest('div.sides').attr('id') == 'middle'){
                    post_data[0][1][post_data[0][0]][1][0] = $(this).val();
                }
                if($(this).closest('div.sides').attr('id') == 'below'){
                    post_data[0][1][post_data[0][0]][2][0] = $(this).val();
                }
            });
            $(content+' div#above span label:nth-child(1) input[type=checkbox], '+content+' div#below span label:nth-child(1) input[type=checkbox]').change(function(){
                val = ($(this).prop('checked')) ? 0 : $(this).closest('span').find('label:nth-child(2) input').val();
                $(this).closest('span').find('label:nth-child(2)').css('display', 'inline-block');
                if(val == 0){
                    $(this).closest('span').find('label:nth-child(2)').css('display', 'none');
                }

                let side = ($(this).closest('div').attr('id') == 'above') ? 0 : 2;
                post_data[0][1][post_data[0][0]][side][1] = val;
            });
            $(content+' div.sides label#grp-size select').change(function(){
                if($(this).closest('div.sides').attr('id') == 'above'){
                    post_data[0][1][post_data[0][0]][0][2] = $(this).val();
                }
                if($(this).closest('div.sides').attr('id') == 'middle'){
                    post_data[0][1][post_data[0][0]][1][2] = $(this).val();
                }
                if($(this).closest('div.sides').attr('id') == 'below'){
                    post_data[0][1][post_data[0][0]][2][2] = $(this).val();
                }
            });
            $(content+' div#above span label:nth-child(2) input, '+content+' div#below span label:nth-child(2) input').change(function(){
                let side = ($(this).closest('div').attr('id') == 'above') ? 0 : 2;
                post_data[0][1][post_data[0][0]][side][1] = $(this).val();
            });

            $(content+':nth-child(2) select').change(function(){
                if($(this).index() == 0){
                    post_data[0][1][post_data[0][0]][0] = $(this).val();
                }
                if($(this).index() == 1){
                    post_data[0][1][post_data[0][0]][1] = $(this).val();
                }
                if($(this).index() == 2){
                    post_data[0][1][post_data[0][0]][2] = $(this).val();
                }
            });

            $(overlay+' div#type-3 span a').click(function(){
                post_data[0][2][1][0] = $(this).closest('div').find('textarea').val();
                $(this).closest('div.screen-overlay').css("display", "none");
                if($(this).index() == 1 && post_data[0][2][1][0] != ""){
                    post_data[0][2][0] = "";
                    home_opts[1][0][post_data[0][0]] = 0;
                    $(feed+' section#body ul:nth-child('+(post_data[0][0]+1)+')').empty();
                    post_data[1][post_data[0][0]] = [];
                    animateHeight();
                    // console.log($(feed+' ul#body').html());
                    home_processor([[post_type, post_data[0]], [0, 1]], "feed");
                }
            });

            return false;
        });
    }
}