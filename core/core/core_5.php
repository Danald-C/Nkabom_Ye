<?php
	require_once("../core_1.php");
?>
<?php
	
	$action = @$_REQUEST['action'];
	$mode = @$_REQUEST['mode'];

	// $action = []; //
	// $mode = "att-1"; //
	
	$data = array();
	
	if(isset($mode)){
		if($mode == "att-1"){
			processor_1($action);
			$mode = "att-1";
		}
	}
	
	function processor_1($action){
		global $objs;
		
		global $data;
		global $mode;
		
		
		$currDB_obj = $objs[0][$objs[1]->org_id[1]];
		$tbs_obj = db_obj_tbls($currDB_obj);
		
		// ->->->->->->->->	DEBUG
		// $objs[2]->request_dir(array(3, "data_2", "")); // Debug Dir
		// file_put_contents($objs[2]->get_dir.DS."debug.json", $action); // Save Debug
		// $action = file_get_contents($objs[2]->get_dir.DS."debug.json"); // Get Debug
		// ->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->
		// ../../php/php.exe
		
		$action = json_decode($action, true);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		
		
		$att_id_data = $new_data[0][0];
		$sel_mode = $att_id_data[1][0][0];

		$mode = ($sel_mode == 0) ? 0 : array($att_id_data[1][0][1][0], $att_id_data[1][0][1][1]);
		$sel_lvl = array($objs[1]->org_id[2], $mode);
		$max_absent = 4;
		
		$this_data = get_lvl_grp_1($sel_lvl[0], $objs[1]->org_id[0]);
		$grp_set = $this_data[1];
		$grp_i = get_lvl_i($sel_lvl[0][2], $grp_set[0], 1);
		
		// $all_paths = array(array($sel_lvl), array($grp_set[0][$grp_i][0]), array()); // [0] Paths; [1] Assoc Labels
		$this_lvl = array($sel_lvl);
		$all_paths = array(array($this_lvl), array($grp_set[0][$grp_i][0]), array()); // [0] Paths; [1] Assoc Labels
		
		// GRPS
		$take_comm = true;
		$all_migrants = ($att_id_data[2][3][0] == "All") ? true : false;
		if($sel_mode == 1){ // Grp
			
			for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){
				if($att_id_data[1][0][1][0] == $grp_set[0][$grp_i][0][$i][1]){ // On Label
					if($att_id_data[1][6][1] == 1 || $all_migrants && $att_id_data[1][6][1] == 0){ // Creating for Community/Guest Grps
						$communities = $grp_set[0][$grp_i][0][$i][0][0][1][0];
						for($j=0; $j<count($communities); $j++){
							$origin_path = array($grp_set[0][$grp_i][0][$i][0][0][0][1], $sel_lvl[1]);
							$this_path = array(array($communities[$j][0], $sel_lvl[1]), $origin_path);
							// $all_paths[0][] = array($communities[$j][0], $sel_lvl[1]);
							$all_paths[0][] = $this_path;
							
							$this_data = get_lvl_grp_1($communities[$j][0], $objs[1]->org_id[0]);
							$grp_set_each = $this_data[1];
							$grp_i_each = get_lvl_i($communities[$j][0][2], $grp_set_each[0], 1);
							$all_paths[1][] = $grp_set_each[0][$grp_i_each][0];
						}
						$take_comm = false;
					}
				}
			}
		}
		// ->->
		
		if($att_id_data[1][1] == ""){
			$att_id_data[1][1] = date("Y-m-d");
		}

		// $action[1] = 2;
		if($action[1] == 1){
			$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
			$mem_data = $objs[2]->file_data("", $mem_data_file, true);
			
			$sel_mems = $att_id_data[0];
			$prefs = u_prefs(); // U Preferences/Settings
			if($new_data[1] == 1){ // Save Att
				// Create a Control File if not exist or manage existing.
				for($i=0; $i<count($all_paths[0]); $i++){
					// $get_sects = array(0, array(array(0, $all_paths[1][$i][0][0][0])));
					$get_sects = array(0, array(array($all_paths[1][$i][0][0][0], 0)));
					if($sel_mode == 1){ // Grp. Can still contain Main found only on the Grps when viewed mems by 'All, Home, Subscribed grp-paths'
						$get_sects = array(0, array());
						for($j=1; $j<count($all_paths[1][$i]); $j++){ // Skip Home/Main
							$get_sects[0] = $all_paths[1][$i][$j][1]; // Label
							if(!$objs[2]->arr_equal($all_paths[0][$i][0][0], $objs[1]->org_id[2])){ // Migrant Grps
								if($all_paths[1][$i][$j][0][0][0][0][0] == 2 && $all_paths[1][$i][$j][0][0][0][0][1] == $all_paths[0][$i][0][1][0] && $all_paths[1][$i][$j][0][0][0][0][2] == 1){
									$get_sects[0] = $all_paths[0][$i][0][1][0]; // Label
								}
							}
							if($get_sects[0] == $all_paths[0][$i][0][1][0]){ // On Sel Label
								for($k=1; $k<count($all_paths[1][$i][$j][0][1]["grp_arr"]); $k++){
									$get_now = false;
									if($all_paths[1][$i][$j][0][1]["grp_arr"][$k][2] == 1){ // Section is On
										if($att_id_data[1][6][2] == 1){ // Creating for All Sections
											$get_now = true;
										}else{
											if($all_paths[1][$i][$j][0][1]["grp_arr"][$k][3] == $all_paths[0][$i][0][1][1]){ // On Sel Section
												$get_now = true;
											}
										}
									}
									if($get_now){
										$get_sects[1][] = array($all_paths[1][$i][$j][0][1]["grp_arr"][$k][1], $all_paths[1][$i][$j][0][1]["grp_arr"][$k][3]);
									}
								}
							}
						}
					}
					
					// Rearrange Sections bringing sel section to first/0th index
					if($att_id_data[1][6][2] == 1){ // Creating for All Sections
						$get_grpsRearranged = $get_sects[1];
						$get_sects[1] = array();
						for($j=0; $j<count($get_grpsRearranged); $j++){
							if(count($get_sects[1]) == 0){ // Get the Sel Section on empty
								if($get_grpsRearranged[$j][1] == $all_paths[0][$i][0][1][1]){ // On Sel Section
									$get_sects[1][] = $get_grpsRearranged[$j];
									$j = -1; // Restart iteration
								}
							}else{
								if($get_grpsRearranged[$j][1] != $all_paths[0][$i][0][1][1]){ // On other Sections
									$get_sects[1][] = $get_grpsRearranged[$j];
								}
							}
						}
					}

					for($j=0; $j<count($get_sects[1]); $j++){ // Each Section
						if(is_array($all_paths[0][$i][0][1])){
							$all_paths[0][$i][0][1][1] = $get_sects[1][$j][1]; // Assign sel Sect to collected sects
							for($k=0; $k<count($all_paths[0][$i]); $k++){ // Each Section
								$all_paths[0][$i][$k][1][1] = $get_sects[1][$j][1]; // Assign sel Sect to collected sects
							}
						}
						$origin_path = $all_paths[0][0];

						$sect_path_1 = comp_control_filename($all_paths[0][$i]);
						$data_con_file = gen_data_controlFile(array("data_2", $sect_path_1), $att_id_data[1][1]); // Get the file to first exist
						
						$sect_path_2 = comp_control_filename($all_paths[0][$i], $att_id_data[1][1], 1); // Att filename

						$att_save_type = (!$objs[2]->fileExists(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $sect_path_2.".json")) ? 1 : 0;
						$att_keep_new = att_get_keep_file(array($att_id_data[1], $sect_path_2, $sel_mems, array($origin_path, $all_paths[0][$i])), $get_sects[1][$j], $att_save_type);
						
						// if($i == 0 && $get_sects[1][$j][1] == $att_id_data[1][0][1][1]){
						if($i == 0 && $get_sects[1][$j][1] == 0 || $i == 0 && $get_sects[1][$j][1] == $att_id_data[1][0][1][1]){
							$att_keep = $att_keep_new[0];
							$new_data[0][0][1] = $att_keep_new[2];

							// for($k=0; $k<count($att_keep); $k++){
							// 	for($l=0; $l<count($att_keep[$k][0][1]); $l++){
							// 		print_r($att_keep[$k][0][1][$l]);
							// 		echo "<br />";
							// 		for($m=1; $m<count($att_keep[$k]); $m++){
							// 			print_r($att_keep[$k][$m][0]);
							// 			echo ": ";
							// 			print_r($att_keep[$k][$m][1][$l]);
							// 			echo "<br />";
							// 		}
							// 		echo "<br />";
							// 	}
							// }
						}
					}
				}
				
				$att_id_data[1] = $new_data[0][0][1];
				// $track = ($att_id_data[1][5] == 1) ? 1 : 0;
				$track = $att_id_data[1][5];
			}elseif($new_data[1] == 2){ // Remove Att
				// $active_att = att_remove($sel_lvl, $new_data[0][1]);
				$active_att = att_remove($all_paths[0][0], $new_data[0][1]);
				$att_id_data[1] = array(array(0, array(0, 0)), "", array(array(), -1), "", 0, 1, array(0, 0));
				
				$track = (in_array(1, $active_att)) ? 1 : 0; // Attendance removed were active ones
			}else{ // Clear Tmp
			}
						
			// $att_data[$sel_mode] = grpsAtt_data($sel_grp_type);	
			$att_data[$sel_mode] = grpsAtt_data($all_paths[0]);	
			
			## TRACK ATTENDANCE
			if($track == 1 && $att_id_data[1][2][1] >= 0){
				$holdTmp = $att_data[$sel_mode][0];
				// $holdTmp[0] = $objs[2]->reverse_arr(get_from_iOne($holdTmp[0]));
				$holdTmp[0] = get_from_iOne($holdTmp[0]);
				// mems_activity_engine($sel_lvl, $holdTmp, $att_id_data[1], $max_absent, $tbs_obj);
				mems_activity_engine($all_paths[0][0], $holdTmp, $att_id_data[1], $max_absent, $tbs_obj);
			}
			
			// u_prefs($prefs);
		}
		
		if($action[1] == 2){
			$holdTmp = $att_data[$sel_mode][0];
			$holdTmp[0] = $objs[2]->reverse_arr(get_from_iOne($holdTmp[0]));
			// mems_activity_engine($sel_lvl, $holdTmp, $att_id_data[1], $max_absent, $tbs_obj);
			mems_activity_engine($all_paths[0][0], $holdTmp, $att_id_data[1], $max_absent, $tbs_obj);
		}
		

		// ->->->->->->->->->->->->->->->->->->->->
		// ->->->->->->->->->->->->->->->->->->->->
		$att_data = array(array(), array());
		$sel_grp_type = $all_paths[0];

		if($sel_mode == 1){
			// Whatever the number is comes with its corresponding path on index 1
			if($att_id_data[2][3][0] >= 0 && is_int($att_id_data[2][3][0])){ // Sel Guest/Migrant. is_int() because it can sometimes be a string eg. 'All', 'Local/Home'
				$sel_grp_type[0][0][0] = $att_id_data[2][3][1][0][2];
			}else{
				// if($att_id_data[2][3][0] == "All"){
				if($all_migrants){
				}else{ // Home
				}
			}
			
			for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){
				if($att_id_data[2][0] == 0){ // Home
					if($att_id_data[2][1] == 2 || ($att_id_data[2][1] == 0 && $grp_set[0][$grp_i][0][$i][0][0][0][0][0] == 1)){ // Mixed
						// if($att_id_data[1][0][1][0] == $grp_set[0][$grp_i][0][$i][1] && $take_comm && $all_migrants){ // On Label
						if($att_id_data[1][0][1][0] == $grp_set[0][$grp_i][0][$i][1]){ // On Label
							$lab_num = $grp_set[0][$grp_i][0][$i][1];
							
							$communities = $grp_set[0][$grp_i][0][$i][0][0][1][0];
							$origin_path = array($grp_set[0][$grp_i][0][$i][0][0][0][1], $sel_lvl[1]);
							for($j=0; $j<count($communities); $j++){
								$this_path = array(array($communities[$j][0], $sel_lvl[1]), $origin_path);
								// $sel_grp_type[] = array($communities[$j][0], $sel_lvl[1]);
								$sel_grp_type[] = $this_path;
							
								$this_data = get_lvl_grp_1($communities[$j][0], $objs[1]->org_id[0]);
								$grp_set_each = $this_data[1];
								$grp_i_each = get_lvl_i($communities[$j][0][2], $grp_set_each[0], 1);
								$all_paths[1][] = $grp_set_each[0][$grp_i_each][0];
							}
						}
					}
				}else{ // Foreign
					// if($att_id_data[2][2] == 1 && $grp_set[0][$grp_i][0][$i][0][0][0][0][0] == 2 && $grp_set[0][$grp_i][0][$i][0][0][0][0][1] == $att_id_data[1][0][1][0] && $grp_set[0][$grp_i][0][$i][0][0][0][0][2] == 1){ // Subscribed
					if(($att_id_data[2][2] == 0 || $att_id_data[2][2] == 1) && $grp_set[0][$grp_i][0][$i][0][0][0][0][0] == 2 && $grp_set[0][$grp_i][0][$i][0][0][0][0][1] == $att_id_data[1][0][1][0] && $grp_set[0][$grp_i][0][$i][0][0][0][0][2] == 1){ // Subscribed
						$origin_path = array($grp_set[0][$grp_i][0][$i][0][0][0][1], $sel_grp_type[0][0][1]);
						$sel_grp_type[0] = array($sel_grp_type[0][0], $origin_path);
						$lab_num = $grp_set[0][$grp_i][0][$i][0][0][0][0][1];
					}
				}
			}
		}
		$att_data[$sel_mode] = grpsAtt_data($sel_grp_type);
		$all_paths[0] = $sel_grp_type;
		// ->->->->->->->->->->->->->->->->->->->->
		// ->->->->->->->->->->->->->->->->->->->->


		$att_keep_wrapper = array(array(), array());
		for($i=0; $i<count($att_data[$sel_mode]); $i++){
			$new_att_data_2 = get_from_iOne($att_data[$sel_mode][$i][0]);
			$origin_path = $all_paths[0][0];
			$path = $att_data[$sel_mode][$i][1];
			
			// CHANGE DIRECTION 1
			if($objs[2]->arr_equal($path[0], $objs[1]->org_id[2]) && $i == 0){
				/* $data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), comp_control_filename($path)."_data.json");
				$att_dt_src_old = $objs[2]->file_data("", $data_file, true);
				$att_dt_src_new = array($att_dt_src_old[0]);
				$all_dates = $objs[2]->reverse_arr(get_from_iOne($att_dt_src_old));
				for($j=0; $j<count($all_dates); $j++){ // All Dates
					$att_dt_src_new[] = $all_dates[$j];
				}
				$att_dt_src_old = $objs[2]->file_data($att_dt_src_new, $data_file, false); */
			}
			
						// print_r($path);
						// echo "<br />";
			$att_keep_wrapper[$sel_mode][$i] = array(array(), array(), array(), array());
			$mnth_taken_grp = array();
			for($j=0; $j<count($new_att_data_2); $j++){ // All Dates
				$month = date('Y', strtotime($new_att_data_2[$j][0]))."-".date('m', strtotime($new_att_data_2[$j][0]));
				
				// $att_name = comp_control_filename($path, $new_att_data_2[$j][0], 1);
				$att_name = comp_control_filename($path, $new_att_data_2[$j][0], 1);
				$att_keep_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $att_name.".json");
				if(!in_array($month, $mnth_taken_grp)){ // This because multiple dates could belong in a single month. So avoid duplicates.. For each month.
					$att_keep = $objs[2]->file_data("", $att_keep_file, true); // Gets the whole month.
					
					$take_day = array();
					for($k=0; $k<count($att_keep); $k++){
						if($sel_mode == 1){ // For Sel Grp
							if(!$objs[2]->arr_equal($origin_path[0][0], $path[0][0])){ // Current path is subscriber/Guest/Migrant grp
								$take_sess = array();
								for($l=0; $l<count($att_keep[$k][0][1]); $l++){
									$att_session = $att_keep[$k][0][1][$l];
									
									// Guest grp att
									if(count($att_session[2][0]) == 0 || !$objs[2]->arr_equal($att_session[2][0][0][0], $origin_path[0][0])){ // Session was Not created by current home/host. Section isn't empty with mems
										$take_sess[] = $att_session[2][1];
										for($m=1; $m<count($att_keep[$k]); $m++){
											$each_mem = $att_keep[$k][$m];
											$att_keep[$k][$m][1] = clearOn_i(array(1), $each_mem[1], $take_sess);
										}
									}else{
										// Guest grp att
										if(count($att_keep[$k]) == 1){ // Was created by current home/host, but Sect has no Mem
											$take_day[] = $att_keep[$k][0][0]; // Date
										}
									}
								}
								$att_keep[$k][0][1] = clearOn_i(array(2, 1), $att_keep[$k][0][1], $take_sess);
								if(count($att_keep[$k][0][1]) == 0){
									$take_day[] = $att_keep[$k][0][0]; // Date
								}
							}
							//
						}
					}

					$att_keep = clearOn_i(array(0, 0), $att_keep, $take_day);
					for($k=0; $k<count($att_keep); $k++){
						/* print_r($k." ");
						print_r($att_keep[$k]);
						echo "<br />";
						print_r($path[0]);
						echo "<br /><br />"; */
						if(count($att_keep[$k][0][1]) == 0){
							// att_remove($all_paths[0][0], array(array(array($att_keep[$k][0][0], array()), 0)));
						}

						// CHANGE DIRECTION 2
						if($objs[2]->arr_equal($path[0], $objs[1]->org_id[2]) && $i == 0){
							/* for($l=1; $l<count($att_keep[$k]); $l++){
								$att_keep[$k][$l][1] = $objs[2]->reverse_arr($att_keep[$k][$l][1]);
							}
							$att_keep[$k][0][1] = $objs[2]->reverse_arr($att_keep[$k][0][1]); */
						}

						$att_keep_wrapper[$sel_mode][$i][0][] = $att_keep[$k];
						$att_keep_wrapper[$sel_mode][$i][3][0] = ($objs[2]->arr_equal($origin_path[0][0], $path[0][0])) ? 0 : 1;
					}
					// CHANGE DIRECTION 3
					if($objs[2]->arr_equal($path[0], $objs[1]->org_id[2]) && $i == 0){
						/* $att_keep = $objs[2]->reverse_arr($att_keep);
						$att_keep = $objs[2]->file_data($att_keep, $att_keep_file, false); */
					}
					
					$mnth_taken_grp[] = $month;
				}
			}
			$att_keep_wrapper[$sel_mode][$i][1] = $path;
			$att_keep_wrapper[$sel_mode][$i][2] = get_org_letterHeading($path[0][0]);
		}
		
		/* for($i=0; $i<count($att_keep_wrapper[$sel_mode]); $i++){
			$each_path = $att_keep_wrapper[$sel_mode][$i]; // [0] Dates data; [1] Path
			print_r($each_path[1]);
			echo "<br /><br />";
			print_r($each_path[3]);
			echo "<br /><br />";
			for($j=0; $j<count($each_path[0]); $j++){
				for($l=0; $l<count($each_path[0][$j][0][1]); $l++){
					print_r($each_path[0][$j][0][1][$l]);
					echo "<br /><br />";
				}
			}
		} */


		$data = array($att_keep_wrapper, $att_id_data[1], array($objs[1]->org_id));
	}
	
	$json = json_encode(array("data"=>$data, "mode"=>$mode));
	echo $json;
?>