<?php
	require_once("../core_1.php");
?>
<?php
	
	// $action = @$_REQUEST['action'];
	// $mode = @$_REQUEST['mode'];

	$action = []; //
	$mode = "feed"; //
	
	$data = array();
	
	if(isset($mode)){
		if($mode == "feed"){
			processor_1($action);
			$mode = "feed";
		}
	}
	
	function processor_1($action){
		global $objs;
		
		global $data;
		global $mode;
		
		
		$currDB_obj = $objs[0][$objs[1]->org_id[1]];
		$tbs_obj = db_obj_tbls($currDB_obj);
		
		// ->->->->->->->->	DEBUG
		$objs[2]->request_dir(array(3, "data_2", "")); // Debug Dir
		// file_put_contents($objs[2]->get_dir.DS."debug.json", $action); // Save Debug
		$action = file_get_contents($objs[2]->get_dir.DS."debug.json"); // Get Debug
		// ->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->
		
		$action = json_decode($action, true);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		
		$call_type = $new_data[1][0];
		$grp_type = ($call_type == 0) ? 0 : array($new_data[1][1][1][1], $new_data[1][1][1][2]); // Grp / Label
		$sel_lvl = array($objs[1]->org_id[2], $grp_type);
		// $new_data[1][2][0] = "2024-09-01 09:53:26am";
		$date = ($new_data[1][2][0] == "") ? date("Y-m-d h:i:sa") : $new_data[1][2][0];
		
		if($action[1][1] == 1){ // Add a Post
			$post_file_1 = comp_control_filename(array($sel_lvl));
			$data_con_file = gen_data_controlFile(array(array("data_4", "data_1"), $post_file_1), $date); // Get the file to first exist
			$post_file_2 = comp_control_filename(array($sel_lvl), $date, 1);
			$this_path = array_merge(array(org_data($objs[1]->org_id[0])[1]), array("data_4", "data_1"));
			$post_data_file = array(1, $this_path, $post_file_2.".json");
			$post_data = array();
			$num = 1;
			if($new_data[0] == 0){ // New Post
				if($new_data[1][2][0] == ""){
					$new_data[1][2][0] = $date;
				}
				if(!$objs[2]->fileExists(1, $this_path, $post_file_2.".json")){
					$post_data[] = array($new_data[1], array(1, $num));
				}else{
					$post_data = $objs[2]->file_data("", $post_data_file, true);
					$num = $post_data[0][1][1] + 1;
					array_unshift($post_data, array($new_data[1], array(1, $num)));
				}
			}
			$post_data = $objs[2]->file_data($post_data, $post_data_file, false);
		}
		
		

		$this_data = get_lvl_grp_1($sel_lvl[0], $objs[1]->org_id[0]);
		$grp_set = $this_data[1];
		$grp_i = get_lvl_i($sel_lvl[0][2], $grp_set[0], 1);
		$lvl_set = $this_data[2];
		$lvl_set_i = get_lvl_i($sel_lvl[0][1], $lvl_set[0]);
		$sel_grp = get_lvl_grp_1($sel_lvl[0])[0];

		// $call_type = 1;
		$newSel_lvl = $sel_lvl;
		$all_posts = array();
		for($i=1; $i<count($lvl_set[0]); $i++){
			$newSel_lvl[0][1] = $lvl_set[0][$i][2];
			$grp_set = get_sel_lvl($newSel_lvl[0], $lvl_set[0][$i])[0];

			// echo "<strong>";
			// print_r($lvl_set[0][$i][0]);
			// echo "</strong>";
			// echo "<br />----------------------------<br />";
			for($j=0; $j<count($grp_set); $j++){
				$each_grp = $grp_set[$j];
				$newSel_lvl[0][2] = $each_grp[1];
				
				// print_r($each_grp[0][0][1][0][0]);
				// echo "<br />----------------------------<br />";
				if($call_type == 0){ // Home/Main
					// print_r($each_grp[0][0]);
				}else{ // Labels
					for($k=1; $k<count($each_grp[0]); $k++){
						$each_label = $each_grp[0][$k];
						// print_r($each_label);
						// echo "<br />";
					}
					// echo "<br />";
				}



				$post_file_name = comp_control_filename(array($newSel_lvl), $date, 1);
				$this_path = array_merge(array(org_data($objs[1]->org_id[0])[1]), array("data_4", "data_1"));
				$post_data_file = array(1, $this_path, $post_file_name.".json");
				$post_data = $objs[2]->file_data("", $post_data_file, true);
				$get_post = array(array(), $newSel_lvl);
				// print_r($newSel_lvl);
				// echo "<br /><br />";
				if($objs[2]->fileExists(1, $this_path, $post_file_name.".json") && count($post_data) > 0){
					$post_lvl_i = get_lvl_i($newSel_lvl[0][1], $lvl_set[0]);
					
					for($k=0; $k<count($post_data); $k++){
						$each_post = $post_data[$k];
						$post_type = $each_post[0][0];
						$sel_post = $each_post[0][1][$post_type];
						if(explode('-', $date)[1] == explode('-', $each_post[0][2][0])[1]){ // On sel month
							$post_out = array($each_post[0][2], $each_post[1]);
							
							if($post_type == 0){ // Home/Main Post
								$above = $sel_post[0];
								$middle = $sel_post[1];
								$below = $sel_post[2];
								
								if($above[0] == 1){ // Above lvls is On
									$lvl_diff = $newSel_lvl[0][1] - $sel_lvl[0][1];
									if($sel_lvl[0][1] < $newSel_lvl[0][1] && ($lvl_diff <= $above[1] || $above[1] == 0)){ // Curr Lvl must be above this Post's Lvl
										if($above[1] == 0){
											for($l=1; $l<count($lvl_set[0]); $l++){
												if($l+1 < count($lvl_set[0]) && $lvl_set[0][$l+1][2] < $newSel_lvl[0][1]){
													$above[1] += 1;
												}
											}
										}
										$direction = 0;
										$i_set = traverse_i($lvl_set[0], array($direction, $post_lvl_i, $above[1]));
										$parGrps = filter_grps($lvl_set[0], $i_set, array(array($each_grp[0][0][1][2][0], $newSel_lvl[0][2])), $newSel_lvl[0], array($direction, $above[2]));
										$relates = 0;
										for($l=0; $l<count($parGrps); $l++){
											if($parGrps[$l][1] == $sel_lvl[0][2]){
												$relates = 1;
											}
										}
										if($relates == 1){
											$get_post[0][] = $post_out;
										}
									}
								}
								if($middle[0] == 1){ // Middle lvl is On
									if($newSel_lvl[0][1] == $sel_lvl[0][1]){ // On same Lvl
										if($middle[2] == 1){ // Get by Related
											$i_set = traverse_i($lvl_set[0], array(0, $post_lvl_i, 1)); // Parent Lvl i
											for($l=0; $l<count($i_set); $l++){
												$lvl_i = $i_set[$l];
												$this_lvl = $lvl_set[0][$lvl_i];
												$traversed_grp_set = get_sel_lvl(array($newSel_lvl[0][0], $this_lvl[2], 1), $this_lvl)[0];
												$get_pars = array();
												for($m=0; $m<count($traversed_grp_set); $m++){
													if(in_array($traversed_grp_set[$m][1], $each_grp[0][0][1][2][0])){
														$get_pars[] = $traversed_grp_set[$m][1];
													}
												}
												for($m=0; $m<count($get_pars); $m++){
													if(in_array($get_pars[$m], $sel_grp[0][1][2][0])){
														$get_post[0][] = $post_out;
													}
												}
											}
										}else{ // Get All
											for($m=0; $m<count($grp_set); $m++){
												for($n=0; $n<count($grp_set[$m][0][0][1][2][0]); $n++){
													$get_post[0][] = $post_out;
												}
											}
										}
									}
								}
								if($below[0] == 1){ // Below lvls is On
									$lvl_diff = $sel_lvl[0][1] - $newSel_lvl[0][1];
									if($sel_lvl[0][1] > $newSel_lvl[0][1] && $lvl_diff <= $below[1]){ // Curr Lvl must be below this Post's Lvl
										if($below[1] == 0){
											for($l=$lvl_set_i; $l<count($lvl_set[0]); $l++){
												$below[1] += 1; // Current & 0th index
											}
										}
										$direction = 1;
										$i_set = traverse_i($lvl_set[0], array($direction, $post_lvl_i, $below[1]));
										$parGrps = filter_grps($lvl_set[0], $i_set, array(array($each_grp[0][0][1][2][0], $newSel_lvl[0][2])), $newSel_lvl[0], array($direction, $below[2]));
										$relates = 0;
										for($l=0; $l<count($parGrps); $l++){
											if($parGrps[$l][1] == $sel_lvl[0][2]){
												$relates = 1;
											}
										}
										if($relates == 1){
											$get_post[0][] = $post_out;
										}
									}
								}
							}else{
								// Label Post
							}
						}
					}
				}
				if(count($get_post[0]) > 0){
					$all_posts[] = $get_post;
				}

				// echo "<br />";
			}
		}
		$filter_data = filter_comm_labels($sel_grp, $mem_data, $tbs_obj);
		
		/* for($i=0; $i<count($all_posts); $i++){
			print_r($all_posts[$i]);
			echo "<br /><br />";
		} */

        $data = array($all_posts, array($date, $sel_lvl, $filter_data[0]));
    }
	
    $json = json_encode(array("data"=>$data, "mode"=>$mode));
    // echo $json;
?>