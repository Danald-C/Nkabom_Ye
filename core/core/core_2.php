<?php
	require_once("../core_1.php");
?>
<?php
	
	$action = @$_REQUEST['action'];
	$mode = @$_REQUEST['mode'];

	// $action = []; //
	// $mode = "orgs"; //
	
	$data = array();
	
	if(isset($mode)){
		if($mode == "orgs"){
			processor_1($action);
			$mode = "orgs";
		}
	}
	
	function processor_1($action){
		global $objs;
		
		global $data;
		
		// $objs[2]->request_dir(array(3, "data_2", ""));
		// file_put_contents($objs[2]->get_dir.DS."debug.json", json_encode($action)); // Debug
		// ->->->->->->->->	DEBUG
		// $objs[2]->request_dir(array(3, "data_2", "")); // Debug Dir
		// file_put_contents($objs[2]->get_dir.DS."debug.json", $action); // Save Debug
		// $action = file_get_contents($objs[2]->get_dir.DS."debug.json"); // Get Debug
		// ->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->

		$action = json_decode($action, true);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		
		$org_id = $new_data[0][0];
		$sel_lvl = $new_data[0][1];
		$natives = $new_data[2][1][0]-1; // -1 because Ajax renders 0 empty. So increment 1 in js, decrement 1 here.
		
		$obj_i = currDB_obj($org_id);
		$currDB_obj = $objs[0][$obj_i];
		$tbs_obj = db_obj_tbls($currDB_obj);
		
		# Lvl
		if($action[1][1] > 1 || $action[1][1] == 0 || ($action[1][1] == 1 && $action[1][0] > 0 || ($action[1][1] == 1 && $action[1][0] == 0 && $new_data[1][0] > 0))){
			$this_data = get_sel_set_lvls($org_id, $sel_lvl[1])[0];
			$lvls_data = $this_data[0];
			$lvls_data_file = $this_data[1];
		}
		
		if($action[1][1] == 1){ // Lvl Set, Lvl & Grps Names
			if($action[1][0] == 0){ // Lvl Set
				if($new_data[1][0] == 0){ // New Set
					$lvls_data = establish_lvl_grp(array(array(), array()), $org_id, array(array(0, 0), array(array(1, 1, 0), $new_data[1][1])));
					$lvls_data_file = $lvls_data[1];
					$sel_lvl[1] = $lvls_data[2];
					$lvls_data = $objs[2]->file_data($lvls_data[0], $lvls_data_file, false);
				}else{ // Existing Set
					$lvls_data = establish_lvl_grp(array($lvls_data, $lvls_data_file), $org_id, array(array(0, 1), array($sel_lvl[1], $new_data[1][1])))[0];
				}
			}elseif($action[1][0] == 1){ // Lvls
				if($new_data[1][0] == 0){ // New Lvl
					$lvls_data = establish_lvl_grp(array($lvls_data, $lvls_data_file), $org_id, array(array(1, 0), array($sel_lvl[1], $new_data[1][1])))[0];
					
					$sel_lvl[0][0] = count($lvls_data)-1; // View from this lvl
					$sel_lvl[1][1] = $lvls_data[0][0]; // 
					$sel_lvl[1][2] = 1; // Grp number
				}else{ // Existing Lvl
					$lvls_data = establish_lvl_grp(array($lvls_data, $lvls_data_file), $org_id, array(array(1, 1), array($sel_lvl[1], $new_data[1][1])))[0];
				}
				$lvls_data = $objs[2]->file_data($lvls_data, $lvls_data_file, false);
			}else{ // Grps
				$this_lvl = $lvls_data[get_lvl_i($sel_lvl[1][1], $lvls_data)];
				$lvl_id = $this_lvl[2];
				$lvl_date = $this_lvl[1];
				
				# Level
				// Create corresponding file
				$lvl_data_file = get_lvl_path($org_id, $sel_lvl[1][0].$lvl_id, $lvl_date, "", 1);
				$lvl_data = $objs[2]->file_data("", $lvl_data_file, true);
				
				if($new_data[1][0] == 0){ // New Grp
					$lvls_data = establish_lvl_grp(array($lvls_data, $lvls_data_file), $org_id, array(array(2, 0), array($sel_lvl[1], $new_data[1][1])))[0];
					// print_r($lvls_data);

					$sel_lvl[1][2] = $lvls_data[get_lvl_i($sel_lvl[1][1], $lvls_data)][3]; // Grp number
					$lvls_data = $objs[2]->file_data($lvls_data, $lvls_data_file, false);
				}else{ // Existing Grp
					$lvls_data = establish_lvl_grp(array($lvls_data, $lvls_data_file), $org_id, array(array(2, 1), array($sel_lvl[1], $new_data[1][1])))[0];
				}
			}
		}
		
		if($action[1][1] == 2){ // Lvl Set, Lvl & Grps Remove
			function remove_grp($org_id, $this_lvl_path, $lvls_data, $sel_lvls_data, $tbs_obj){
				global $objs;
				
				$lvl_data_file = get_lvl_path($org_id, $this_lvl_path[0].$this_lvl_path[1], $sel_lvls_data[1], "", 1); // Get lvl-grps file
				$lvl_data = $objs[2]->file_data("", $lvl_data_file, true);
				
				$max_absent = 3;
				for($i=0; $i<count($lvl_data); $i++){
					$this_lvl_path[2] = $lvl_data[$i][1];
					
					// remove_grp_assoc_funcs($this_lvl_path, $org_id, $max_absent, $tbs_obj, $lvls_data[0]);
					remove_grp_assoc_funcs(array(array($this_lvl_path, 0)), $org_id, $max_absent, $tbs_obj, $lvls_data[0]);
				}

			
				// Remove grps file
				$objs[2]->request_dir($lvl_data_file);
				chmod($objs[2]->get_dir.DS.$lvl_data_file[2], 0777);
				unlink($objs[2]->get_dir.DS.$lvl_data_file[2]);

				// Clear from lvls file
				for($i=1; $i<count($lvls_data[0]); $i++){
					if($lvls_data[0][$i][2] == $this_lvl_path[1]){
						array_splice($lvls_data[0], $i, 1);
					}
				}
				$lvls_data[0] = $objs[2]->file_data($lvls_data[0], $lvls_data[1], false);

				return $lvls_data;
			}
			
			$this_lvl = $lvls_data[get_lvl_i($sel_lvl[1][1], $lvls_data)];
			$lvl_id = $this_lvl[2];
			$lvl_date = $this_lvl[1];

			if($action[1][0] == 0){ // Lvls Set
				if(count($this_data[2][0]) > 2){ // At least 1 lvl set must exist. 1 indexed.
					$max_absent = 3;
					$this_lvl_path = $sel_lvl[1];
					for($i=1; $i<count($lvls_data); $i++){
						$this_lvl_path[1] = $lvls_data[$i][2];

						$lvls_data = remove_grp($org_id, $this_lvl_path, array($lvls_data, $lvls_data_file), $lvls_data[$i], $tbs_obj)[0];
						// print_r($lvl_data);
						// echo "<br />";
					}

					// Remove lvls file
					$objs[2]->request_dir($lvls_data_file);
					chmod($objs[2]->get_dir.DS.$lvls_data_file[2], 0777);
					unlink($objs[2]->get_dir.DS.$lvls_data_file[2]);

					// Clear from lvl set file
					for($i=1; $i<count($this_data[2][0]); $i++){
						if($this_data[2][0][$i][2] == $this_lvl_path[0]){
							array_splice($this_data[2][0], $i, 1);
						}
					}
					$this_data[2][0] = $objs[2]->file_data($this_data[2][0], $this_data[2][1], false);

					// Get the First set
					$this_set = $this_data[2][0][1];
					$lvls_data_file = get_lvl_path($org_id, $this_set[2], "", "");
					$lvls_data = $objs[2]->file_data("", $lvls_data_file, true);

					$sel_lvl[0][0] = 0;
					$sel_lvl[1][0] = 1; // Reset lvl set
					$sel_lvl[1][1] = 1; // Reset lvl
					$sel_lvl[1][2] = 1; // Grp number
				}
			}elseif($action[1][0] == 1){ // Lvls
				$max_absent = 3;
				
				if(count($lvls_data) > 2){ // At least 1 lvl must exist. 1 indexed.
					$this_lvl_path = $sel_lvl[1];
					
					$lvls_data = remove_grp($org_id, $this_lvl_path, array($lvls_data, $lvls_data_file), $this_lvl, $tbs_obj)[0];
					
					$sel_lvl[0][0] = 0;
					$sel_lvl[1][1] = 1; // Reset lvl
					$sel_lvl[1][2] = $lvls_data[$sel_lvl[1][1]][3]; // Grp number
				}
			}else{ // Grps
				$lvl_data_file = get_lvl_path($org_id, $sel_lvl[1][0].$lvl_id, $lvl_date, "", 1); // Get lvl-grps file
				$lvl_data = $objs[2]->file_data("", $lvl_data_file, true);

				if(count($lvl_data) > 1){ // At least 1 grp must exist. 0 indexed.
					$max_absent = 3;
					// remove_grp_assoc_funcs($sel_lvl[1], $org_id, $max_absent, $tbs_obj, $lvls_data);
					remove_grp_assoc_funcs(array(array($sel_lvl[1], 0)), $org_id, $max_absent, $tbs_obj, $lvls_data);

					for($i=0; $i<count($lvl_data); $i++){
						if($lvl_data[$i][1] == $sel_lvl[1][2]){ // On grp num
							array_splice($lvl_data, $i, 1);

							// print_r($lvls_data[1]);
							$sel_lvl[1][2] = $lvl_data[0][1]; // Grp number
						}
					}
					$lvl_data = $objs[2]->file_data($lvl_data, $lvl_data_file, false);
				}
			}
		}
		
		if($action[1][1] == 3){ // Mapping Grps
			// print_r($sel_lvl[1]);
			map_lvls_tree($org_id, $sel_lvl[1], $new_data[1], $lvls_data);
		}
		
		if($action[1][1] == 4){
			// 0: in their New Group, all other groups & this group.
			// 1: in their New Group, all other groups but no more in this group.
			// 2: in their New Group, this group but no other group.
			// 3: only in their New Group & nowhere else.

			$all_options = array(array(), array(), array(), array());
			for($i=0; $i<count($new_data[1]); $i++){ // All From
				$from = $new_data[1][$i][0];
				
				// Group in lvl
				$from_lvls_data_file = get_lvl_path($org_id, $from[0], "", "");
				$from_lvls_data = $objs[2]->file_data("", $from_lvls_data_file, true);
				$from_this_lvl = $from_lvls_data[get_lvl_i($from[1], $from_lvls_data)];
				$from_lvl_id = $from_this_lvl[2];
				$from_lvl_date = $from_this_lvl[1];

				$from_lvl_data_file = get_lvl_path($org_id, $from[0].$from_lvl_id, $from_lvl_date, "", 1);
				$from_lvl_data = $objs[2]->file_data("", $from_lvl_data_file, true);
				
				$grp_i = get_lvl_i($from[1], $from_lvl_data, 1);
				for($j=0; $j<count($new_data[1][$i][1]); $j++){
					$to = $new_data[1][$i][1][$j][0];

					for($k=0; $k<count($new_data[1][$i][1][$j][1]); $k++){ // All To
						$mem_id = $new_data[1][$i][1][$j][1][$k][0];
						$from_opts = $new_data[1][$i][1][$j][1][$k][1];
						$presence_in_from = ($from_opts[1] == 1 || $from_opts[1] == 3) ? 0 : 1; // 1, 3: Can no more exist in the From grp
						// Takes care of To & history
						move_mem($mem_id, array($from, $presence_in_from), array($to, 2, $from_opts[0]), $tbs_obj);
						
						if($from_opts[1] == 1){ // in their New Group, all other groups but no more in this group.
							$mem_presence = $objs[2]->val_exist_1($mem_id, $from_lvl_data[$grp_i][0][0][0][0]); // Group Room
							if($mem_presence[0] == 1){ // Main Room
								array_splice($from_lvl_data[$grp_i][0][0][0][0], $mem_presence[1], 1);
							}
							$mem_presence = $objs[2]->val_exist_1($mem_id, $from_lvl_data[$grp_i][0][0][0][1]); // Group Superiors
							if($mem_presence[0] == 1){ // Superious
								array_splice($from_lvl_data[$grp_i][0][0][0][1], $mem_presence[1], 1);
							}
							$mem_presence = $objs[2]->val_exist_1($mem_id, $from_lvl_data[$grp_i][0][0][0][2][0]); // Group Waiting
							if($mem_presence[0] == 1){ // Waiing
								array_splice($from_lvl_data[$grp_i][0][0][0][2][0], $mem_presence[1], 1);
							}
				
							$from_lvl_data = $objs[2]->file_data($from_lvl_data, $from_lvl_data_file, false);
						}
						
						if($from_opts[1] == 2){ // in their New Group, this group but no other group.
							$lvls_set_file = array(1, array($db_name, "data_1", "data_1"), "data_1.json");
							$lvls_set = $objs[2]->file_data("", $lvls_set_file, true);
							for($l=1; $l<count($lvls_set); $l++){
								$lvls_data_file_f = get_lvl_path($org_id, $lvls_set[$l][2], "", "");
								$lvls_data_f = $objs[2]->file_data("", $lvls_data_file_f, true);
								$levels = get_from_iOne($lvls_data_f);
								for($m=0; $m<count($levels); $m++){ // Iterate levels
									$this_lvl_id = $levels[$m][2];
									$this_lvl_date = $levels[$m][1];
									
									# Grp
									$this_lvl_data_file = get_lvl_path($org_id, $lvls_set[$l][2].$this_lvl_id, $this_lvl_date, "", 1);
									$this_lvl_data = $objs[2]->file_data("", $this_lvl_data_file, true);
									
									for($n=0; $n<count($this_lvl_data); $n++){ // Iterate groups
										$each_grp = $this_lvl_data[$n];
										if(!arr_equal($from, array($this_lvl_id, $each_grp[1])) && !arr_equal($to, array($this_lvl_id, $each_grp[1]))){
											$mem_presence = $objs[2]->val_exist_1($mem_id, $each_grp[0][0][0][0]); // Group Room
											if($mem_presence[0] == 1){ // Main Room
												array_splice($this_lvl_data[$n][0][0][0][0], $mem_presence[1], 1);
											}
											$mem_presence = $objs[2]->val_exist_1($mem_id, $each_grp[0][0][0][1]); // Group Superiors
											if($mem_presence[0] == 1){ // Superious
												array_splice($this_lvl_data[$n][0][0][0][1], $mem_presence[1], 1);
											}
											$mem_presence = $objs[2]->val_exist_1($mem_id, $each_grp[0][0][0][2][0]); // Group Waiting
											if($mem_presence[0] == 1){ // Waiting
												array_splice($this_lvl_data[$n][0][0][0][2][0], $mem_presence[1], 1);
											}
										}
									}
									
									$this_lvl_data = $objs[2]->file_data($this_lvl_data, $this_lvl_data_file, false);
								}
							}
						}

						if($from_opts[1] == 3){ // only in their New Group & nowhere else.
							$lvls_set_file = array(1, array($db_name, "data_1", "data_1"), "data_1.json");
							$lvls_set = $objs[2]->file_data("", $lvls_set_file, true);
							for($l=1; $l<count($lvls_set); $l++){
								$lvls_data_file_f = get_lvl_path($org_id, $lvls_set[$l][2], "", "");
								$lvls_data_f = $objs[2]->file_data("", $lvls_data_file_f, true);
								$levels = get_from_iOne($lvls_data_f);
								for($m=0; $m<count($levels); $m++){ // Iterate levels
									$this_lvl_id = $levels[$m][2];
									$this_lvl_date = $levels[$m][1];
									
									# Grp
									$this_lvl_data_file = get_lvl_path($org_id, $lvls_set[$l][2].$this_lvl_id, $this_lvl_date, "", 1);
									$this_lvl_data = $objs[2]->file_data("", $this_lvl_data_file, true);
									
									for($n=0; $n<count($this_lvl_data); $n++){ // Iterate groups
										$each_grp = $this_lvl_data[$n];
										if(!arr_equal($to, array($this_lvl_id, $each_grp[1]))){
											$mem_presence = $objs[2]->val_exist_1($mem_id, $each_grp[0][0][0][0]); // Group Room
											if($mem_presence[0] == 1){ // Main Room
												array_splice($this_lvl_data[$n][0][0][0][0], $mem_presence[1], 1);
											}
											$mem_presence = $objs[2]->val_exist_1($mem_id, $each_grp[0][0][0][1]); // Group Superiors
											if($mem_presence[0] == 1){ // Superiors
												array_splice($this_lvl_data[$n][0][0][0][1], $mem_presence[1], 1);
											}
											$mem_presence = $objs[2]->val_exist_1($mem_id, $each_grp[0][0][0][2][0]); // Group Waiting
											if($mem_presence[0] == 1){ // Waiting
												array_splice($this_lvl_data[$n][0][0][0][2][0], $mem_presence[1], 1);
											}
										}
									}
									
									$this_lvl_data = $objs[2]->file_data($this_lvl_data, $this_lvl_data_file, false);
								}
							}
						}
					}
				}
			}
		}
		
		$extra_actions = array();
		if($action[1][1] == 5){
			if($action[1][0] == 1){ // Waiting
				$this_lvl = $lvls_data[get_lvl_i($sel_lvl[1][1], $lvls_data)];
				$lvl_id = $this_lvl[2];
				$lvl_date = $this_lvl[1];
				
				$lvl_data_file = get_lvl_path($org_id, $sel_lvl[1][0].$lvl_id, $lvl_date, "", 1); // Get lvl file
				$lvl_data = $objs[2]->file_data("", $lvl_data_file, true);
				$this_grp_i = get_lvl_i($sel_lvl[1][2], $lvl_data, 1);

				for($i=0; $i<count($new_data[1]); $i++){
					$mem_id = $new_data[1][$i];
					$lvl_data[$this_grp_i][0][0][0][0][] = $mem_id;
					$val_exist = $objs[2]->val_exist_1($mem_id, $lvl_data[$this_grp_i][0][0][0][2][0]);
					array_splice($lvl_data[$this_grp_i][0][0][0][2][0], $val_exist[1], 1);
					
					// Update Mem Transfer History
					$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_2.json");
					$mem_data = $objs[2]->file_data("", $mem_data_file, true);
					$mem_rec_0 = $tbs_obj[0]->find_by_id($mem_id, "id");
					// print_r($mem_data[$mem_rec_0->f_id][1]);
					for($j=0; $j<count($mem_data[$mem_rec_0->f_id][1]); $j++){
						if(arr_equal($sel_lvl[1], $mem_data[$mem_rec_0->f_id][1][$j][1][1]) && $mem_data[$mem_rec_0->f_id][1][$j][1][2] == 2){
							$mem_data[$mem_rec_0->f_id][1][$j][1][0] = date("Y-m-d");
							$mem_data[$mem_rec_0->f_id][1][$j][1][2] = 1;
						}
					}
					$mem_data = $objs[2]->file_data($mem_data, $mem_data_file, false);
				}
				$lvl_data = $objs[2]->file_data($lvl_data, $lvl_data_file, false);
			}

			if($action[1][0] == 4){ // Main Room
				if($new_data[1][1][1] == 3){ // Make U
					if($new_data[1][1][0] == 0){ // Prep stage
						$sel_mems = $new_data[1][0];
						$org_u = $objs[5]->find_all();
						while($rec = $objs[0][0]->get_selectedResults($org_u)){
							if($rec[2] == $org_id){
								// print_r($sel_mems);
								$val_exist = $objs[2]->val_exist_1($rec[3], $sel_mems);
								if($val_exist[0] == 1){
									array_splice($sel_mems, $val_exist[1], 1);
									$extra_actions[] = array(array("", ""), array(0, $rec[3]));
								}
							}
						}
						for($i=0; $i<count($sel_mems); $i++){
							$collect_data = array([], [], 1);
							$mem_contact = $tbs_obj[3]->findMultiple_by_id($sel_mems[$i], "m_id");
							if($currDB_obj->get_numOFrows($mem_contact) > 0){
								while($rec = $currDB_obj->get_selectedResults($mem_contact)){
									if($rec['contact'] != ""){
										$collect_data[1][] = $rec['contact'];
									}
								}
								if(count($collect_data[1]) == 0){
									$collect_data[2] = 2;
								}
							}else{
								$collect_data[2] = 2;
							}
							
							$mem_email = $tbs_obj[4]->findMultiple_by_id($sel_mems[$i], "m_id");
							if($currDB_obj->get_numOFrows($mem_email) > 0){
								while($rec = $currDB_obj->get_selectedResults($mem_email)){
									if($rec['email'] != ""){
										$collect_data[0][] = $rec['email'];
									}
								}
								if(count($collect_data[0]) == 0){
									$collect_data[2] = 2;
								}
							}else{
								$collect_data[2] = 2;
							}

							$extra_actions[] = array(array($collect_data[0], $collect_data[1]), array($collect_data[2], $sel_mems[$i]));
						}
					}

					if($new_data[1][1][0] == 1){ // Process stage
						$d1_d1_file = array(3, "data_2", "data_1.json");
						$d1_d1 = $objs[2]->file_data("", $d1_d1_file, true);
						$this_org = $objs[4]->find_by_id($org_id, "id");
						for($i=0; $i<count($new_data[1][0]); $i++){
							$this_mem = $new_data[1][0][$i][1];
			
							$objs[3]->pw = $objs[0][0]->escape_value(sha1(trim($new_data[1][0][$i][0][1])));
							$objs[3]->room = $this_org->u_room;
							$objs[3]->type = ($new_data[1][0][$i][0][2] == 1) ? 2 : 3; // 1: Admin; 2: S-U; 3; O-U 
							$objs[3]->date = date("Y-m-d"); // Date they became a user
							$objs[3]->taken_by = $objs[1]->u_id; // Who made them a U. U id.
							if($objs[3]->create()){
								// $d1_d1[0][0] += 1;
								$u_id = $objs[0][0]->new_id;

								$objs[5]->u_id = $u_id;
								$objs[5]->org_id = $this_org->id;
								$objs[5]->m_id = $this_mem;
								$objs[5]->create();
								// print_r("Did we get here?..".$objs[4]->org_id);
								// echo "<br />";

								$u_log_file = "u_".$u_id.$this_org->u_room;
								$objs[2]->file_data(array(), array(3, "data_2", $u_log_file.".json"), false);
								
								$email = implode('', $objs[2]->enc_dec_str($new_data[1][0][$i][0][0][0], true, 6, 3));
								$contact = implode('', $objs[2]->enc_dec_str($new_data[1][0][$i][0][0][1], true, 6, 3));
								$get_data = implode('', $objs[2]->enc_dec_str($new_data[1][0][$i][0][1], true, 6, 3)); // Here for password
								for($j=1; $j<count($d1_d1); $j++){
									if($this_org->u_room == $d1_d1[$j][1]){ // On U-Room
										$d1_d1[$j][0][] = array(array($email, $contact, $get_data), $u_id);
									}
								}
							}
							mem_data_toFile($this_mem, $tbs_obj);
						}
						$d1_d1 = $objs[2]->file_data($d1_d1, $d1_d1_file, false);
					}
				}
			}
		}
		
		// -->-->-->	Create a session on current sel Lvl path
		// -->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->
		$objs[1]->curr_org();
		$objs[1]->curr_org(1, array($org_id, $obj_i, $sel_lvl[1]));
		// -->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->
		// -->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->

		
		
		
		$mem_data_file = array(1, array(org_data($org_id)[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		
		$get_data = get_lvl_grp($sel_lvl[1], $mem_data, $natives, $tbs_obj, $org_id);
		// $curr_state = $new_data[2]; // Send state to get 
		// print_r($new_data[2]);
		$curr_state = display_mem_state($new_data[2][0][1], $new_data[2][0][0]);
		$main_mems = get_mems_onType($get_data, $curr_state[0]);
			
		$lvls_set_file = array(1, array(org_data($org_id)[1], "data_1", "data_1"), "data_1.json");
		$lvls_set = $objs[2]->file_data("", $lvls_set_file, true);
		// $lvl_set = $lvls_set[get_lvl_i($sel_lvl[1][0], $lvls_set)];
		$lvls_set = get_from_iOne($lvls_set);
		


		// -->-->-->-->-->-->-->-->-->	GET LEVEL
		// -->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->
		$sel_lvl[0][0] += 2;
		$sel_lvl[0][1] = 1; // Next level available
		
		$levels = get_from_iOne($lvls_data);
		
		if($sel_lvl[0][0] > count($levels)){
			$sel_lvl[0][0] = count($levels); // Current lvls set
			$sel_lvl[0][1] = 0; // No more next level
		}

		$all_lvl_data = array();
		for($i=0; $i<$sel_lvl[0][0]; $i++){
			$lvl_id = $levels[$i][2];
			$lvl_date = $levels[$i][1];
			
			# Grp
			// $lvl_data_file = get_lvl_path(org_data($org_id)[1], $lvl_id, $lvl_date, "");
			$lvl_data_file = get_lvl_path($org_id, $sel_lvl[1][0].$lvl_id, $lvl_date, "", 1);
			$lvl_data = $objs[2]->file_data("", $lvl_data_file, true);

			$all_lvl_data[] = array($levels[$i], $lvl_data);
		}
		// -->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->
		// -->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->-->

		$data = array($lvls_set, $all_lvl_data, $sel_lvl, array($main_mems, $get_data[0][1], $curr_state), $extra_actions);
	}
	
	$json = json_encode(array("data"=>$data, "mode"=>$mode));
	echo $json;
?>