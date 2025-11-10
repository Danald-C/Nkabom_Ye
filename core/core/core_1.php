<?php
	
	function form_url($url, $req){
		$new_url = $url;
		$new_url .= "?";
		if(is_array($req)){
			for($i=0; $i<count($req); $i++){
				$new_url .= $req[$i];
				if($i != count($req)-1){
					$new_url .= "&";
				}
			}
		}else{
			$new_url .= $req;
		}
		return $new_url;
	}
	
	function set_up(){
		global $objs;
		
		// DEV
		$all_u = $objs[3]->find_all();
		if($objs[0][0]->get_numOFrows($all_u) == 0){
			// $sql = "INSERT INTO `u_grps` (`id`, `pw`, `date`, `type`, `room`, `a_k`) VALUES (NULL, '".sha1($get_data[6])."', '199588-11-14', '0', '0', '0')";
			// $new_core_4->all_Queries($sql);
			
			// Add a Room
			$d1_d1_file = array(3, "data_2", "data_1.json");
			$d1_d1 = $objs[2]->file_data("", $d1_d1_file, true);
			$d1_d1[0][0] += 1;
			
			$objs[3]->pw = sha1($get_data[0][6]);
			$objs[3]->room = $d1_d1[0][0];
			$objs[3]->type = 0; // 1: Admin; 2: S-U; 3; O-U 
			$objs[3]->date = "1988-11-14"; // Date they became a user
			if($objs[3]->create()){
				$new_data = array($get_data[0][7], $get_data[0][8], $get_data[0][6]);
				// $str =  preg_replace('/-+/+/', '', date("Y-m-d"));
				$this_u = $objs[3]->find_by_id($objs[3]::$new_id, "id");
				
				$new_data[0] = implode('', $objs[2]->enc_dec_str($new_data[0], true, 6, 3));
				$new_data[1] = implode('', $objs[2]->enc_dec_str($new_data[1], true, 6, 3));
				$new_data[2] = implode('', $objs[2]->enc_dec_str($new_data[2], true, 6, 3));
				$d1_d1[] = array(array(array($new_data, $this_u->id)), $d1_d1[0][0]);
				$d1_d1 = $objs[2]->file_data($d1_d1, $d1_d1_file, false);
			}
		}
	}
	
	function install_tb_struct(){
		global $objs;
		
		$entry = "";
		$objs[2]->request_dir(array(3, "data_1", ""));
		$lines = file($objs[2]->get_dir.DS."skeleton.sql");
		foreach($lines as $line){
			if(substr($line, 0, 2) == '--' || $line == ''){
				continue;
			}
			$entry .= $line;
			if(substr(trim($line), -1, 1) == ';'){
				$objs[0][count($objs[0])-1]->all_Queries($entry);
				$entry = '';
			}
		}
	}

	function u_department($u_id, $inc_data, $action=array(0, 0)){
		global $objs;
		
		$data = array(0);
		if($action[1] == 0){ // Sign Up
			$d1_d1_file = array(3, "data_2", "data_1.json");
			$d1_d1 = $objs[2]->file_data("", $d1_d1_file, true);

			if($action[0] == 0){ // Stage 1 Uname
				$d1_d1[0][0] += 1;
				
				$objs[3]->room = $d1_d1[0][0];
				$objs[3]->type = $inc_data[1]; // 1: Admin; 2: S-U; 3; O-U 
				$objs[3]->date = date("Y-m-d"); // Date they became a user
				$objs[3]->taken_by = (isset($objs[1]->u_id)) ? $objs[2]->u_id : 0; // Who made them a U. U id.
				// $ret_opts[0] = 0;
				if($objs[3]->create()){
					$inc_data[0][0] = implode('', $objs[2]->enc_dec_str($inc_data[0][0], true, 6, 3));
					$inc_data[0][1] = implode('', $objs[2]->enc_dec_str($inc_data[0][1], true, 6, 3));
					$inc_data[] = ""; // Here for password
					$d1_d1[] = array(array(array($inc_data[0], $objs[0][0]->new_id)), $d1_d1[0][0]);
					$d1_d1 = $objs[2]->file_data($d1_d1, $d1_d1_file, false);
					$data[0] = $objs[0][0]->new_id;
				}
			}
			if($action[0] == 1){ // Stage 2 Pass
				$this_u = $objs[3]->find_by_id($u_id, "id");
				for($i=1; $i<count($d1_d1); $i++){
					if($this_u->room == $d1_d1[$i][1]){ // On U-Room
						for($j=0; $j<count($d1_d1[$i][0]); $j++){
							if($this_u->id == $d1_d1[$i][0][$j][1]){ // On U-Id
								$get_data = implode('', $objs[2]->enc_dec_str($inc_data[0][2], true, 6, 3));
								$d1_d1[$i][0][$j][0][2] = $get_data;
								
								$pass = $objs[0][0]->escape_value(sha1(trim($inc_data[0][2])));
								$this_u->pw = $pass;
								$this_u->a_k = $access_code;
							// print_r(date_create());
								
								$d1_d1 = $objs[2]->file_data($d1_d1, $d1_d1_file, false);
							}
						}
					}
				}
			}
		}
		
		if($action == 1){ // Login

		}

		return $data;
	}
	
	function u_prefs($data=array()){
		global $objs;
		
		// print_r($objs[1]);
		// print_r("Okay i get it..");
		$db_name = org_data($objs[1]->org_id[0])[1];
		$u_data_file = array(1, $db_name, "u_prefs.json");
		
		$u_prefs = array();
		if(!$objs[2]->fileExists(1, $db_name, "u_prefs.json")){
			// Logged In U. Usually, admin
			$u_prefs = array($objs[1]->u_id, array());
			$u_prefs[1][] = array(0, array(array(1, 1), array(1, 1, 1, 1), array(1, 1, 1, 1), array(1, 1, 1), array(1), array(1, 1, 1, 1, 1))); // Display State
			$u_prefs[1][] = array(); // Tmp Attendance: [0] Sel Mems, [1] array(date, index, subject, state)
			$u_data = $objs[2]->file_data(array($u_prefs), $u_data_file, false);
		}else{
			$u_data = $objs[2]->file_data("", $u_data_file, true);
			$u_found = array(array(), 0);
			for($i=0; $i<count($u_data); $i++){
				if($u_data[$i][0] == $objs[1]->u_id){
					$u_prefs = $u_data[$i];
					$u_found[0][] = 1;
					$u_found[1] = $i;
				}else{
					$u_found[0][] = 0;
				}
			}
			if(!in_array(1, $u_found[0])){
				$u_prefs = array($objs[1]->u_id, array());
				$u_prefs[1][] = array(0, array(array(1, 1), array(1, 1, 1, 1), array(1, 1, 1, 1), array(1, 1, 1), array(1), array(1, 1, 1, 1, 1)));
				$u_prefs[1][] = array();
				$u_data[] = $u_prefs;
				$u_data = $objs[2]->file_data($u_data, $u_data_file, false);
			}else{
				// print_r($u_found);
				if(count($data) > 0 && $data[0] > 0 && $data[0] == $u_data[$u_found[1]][0]){ // $data[0]: U id
					$u_data[$u_found[1]][1] = $data[1];
					$u_prefs = $u_data[$u_found[1]];
					$u_data = $objs[2]->file_data($u_data, $u_data_file, false);
				}
			}
		}
		
		return $u_prefs;
	}
	
	function currDB_obj($org_id){
		global $objs;
		
		$this_org = $objs[4]->find_by_id($org_id, "id");
		$data = get_db_data("", $this_org->u_room);
		$currDB_obj = 0;
		for($i=1; $i<count($objs[0]); $i++){
			$org_name_1 = $objs[0][$i]->get_data[0][3];
			$org_cnt_1 = $objs[0][$i]->get_data[1];
		// print_r($this_org->ref_db.", ".$org_name_1.", ".$this_org->u_room.", ".$org_cnt_1." ");
			/* if($this_org->ref_db == $org_name_1){
					$currDB_obj = $i;
			} */
			// print_r("Sub: ".$org_name_1);
			for($j=0; $j<count($data); $j++){
				$org_name_2 = $data[$j][0][3];
				$org_cnt_2 = $data[$j][1];
				// if($org_name_1 == $org_name_2 && $org_cnt_1 == $org_cnt_2){
				if($this_org->ref_db == $org_name_1 && $org_name_1 == $org_name_2 && $org_cnt_1 == $org_cnt_2){
			// echo "<br />";
					$currDB_obj = $i;
				}
			}
		}
		
		return $currDB_obj;
	}
	
	function db_obj_tbls($obj){
		// $all_tables = array("members", "mem_extra_1", "mem_extra_2", "mem_extra_3", "mem_extra_4", "mem_extra_5", "images");
		$each_tb_obj = array();
		
		for($i=1; $i<10; $i++){
			// $each_tb_obj[] = new core_10($obj, $all_tables[$i]);
			$each_tb_obj[] = new core_10($obj, "data_{$i}");
		}
		
		return $each_tb_obj;
	}

	function bu($org_id){ // Backup
		global $objs;
		
		$this_org = $objs[4]->find_by_id($org_id, "id");

		// Backup time
		$date = date('Y-m-d');
		$next_backup = ceil(60*60*24) * 30; // One month
		if(date("Y-m-d", strtotime($this_org->backup)) <= $date){
			$foldername = str_replace('-', '', $date);
			$objs[2]->request_dir(array(1, org_data($org_id)[1], ""));
			$bu_dir_from = $objs[2]->get_dir;
			$bu_dir_to = array(array(3, array("data_3", org_data($org_id)[0], "data_1", $foldername), ""), array(3, array("data_3", org_data($org_id)[0], "data_2"), ""));
			$objs[2]->request_dir($bu_dir_to[0]);
			@mkdir($objs[2]->get_dir, 0744, true); // Prep dir for data files
			$to_1 = $objs[2]->get_dir; // Data files
			$objs[2]->request_dir($bu_dir_to[1]);
			$to_2 = $objs[2]->get_dir; // DB files
			$objs[2]->rem_copy_dir_ingine(array($bu_dir_from, $to_1));
			$currDB_obj = $objs[0][$objs[1]->org_id[1]];
			if($currDB_obj->backup_db_2(true, $to_2.DS.$foldername)){
				$this_org->backup = date("Y-m-d", strtotime($next_backup));
				$this_org->update("id");
			} 
		}
	}
	
	function new_mem($tbs_obj, $currDB_obj, $mem_move){
		global $objs;
		
		// Id, Index
		$mem_id = array(0, 0);
		$date = date("Y-m-d");
		
		$first_u = 0;
		if($tbs_obj[0]->create()){
			$mem_id[0] = $currDB_obj->new_id;
			
			// $first_u = who_is_this($tbs_obj, $mem_id[0]);
			// if($first_u[0] == 1){
				$sel_orgs = $objs[5]->findMultiple_by_id($objs[1]->org_id[0], "org_id");
				while($rec = $currDB_obj->get_selectedResults($sel_orgs)){
					if($rec['u_id'] == $objs[1]->u_id && $rec['m_id'] == 0 && $mem_id[0] == 1){
						$org_u = $objs[5]->find_by_id($rec['id'], "id");
						$org_u->m_id = $mem_id[0];
						$org_u->update("id");
						
						$first_u = 1;
					}
				}
			// }
			
			for($i=1; $i<9; $i++){
				$tbs_obj[$i]->m_id = $mem_id[0];
				if($i == 3 || $i == 4){
					$tbs_obj[$i]->active = 1;
				}
				if($i == 6){ // Member account registration
					$tbs_obj[$i]->date = $date;
					$tbs_obj[$i]->taken_by = ($first_u == 0) ? get_mem_id($objs[1]->u_id, $objs[1]->org_id[0], $tbs_obj, 0)[0] : 0;
					$tbs_obj[$i]->type = 1; // 0 exit; 1 entry
					$tbs_obj[$i]->active = 1; // 0 previous record; 1 most recent/current record
				}
				if($i == 7){
					$tbs_obj[$i]->status = 1;
					$tbs_obj[$i]->auto_off = 1;
					$tbs_obj[$i]->data_progress = 1;
					$tbs_obj[$i]->native = implode('_', $mem_move[1][0]);
				}
				$tbs_obj[$i]->create();
			}
		}
		
		// Member file data
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		$mem_index = count($mem_data);
		$mem_data[] = array(comp_mem_file_data($mem_id[0], $tbs_obj), $mem_index);
		// $mem_data[] = array(array("David", "Danquah"), count($mem_data));
		$mem_data = $objs[2]->file_data($mem_data, $mem_data_file, false);
		
		// Fix mem file index into db
		$mem_id[1] = $mem_index;
		$this_tbl = $tbs_obj[0]->find_by_id($mem_id[0], "id");
		$this_tbl->f_id = $mem_id[1];
		$this_tbl->update("id");
		
		// $reception = 0; // 1: waiting, 0 main room
		move_mem($mem_id[0], $mem_move[0], $mem_move[1], $tbs_obj);
		
		return $mem_id;
	}

	function restoreData_file(){ // Only when File is corrupt or data missing
		global $objs;
	
		$currDB_obj = $objs[0][$objs[1]->org_id[1]];
		$tbs_obj = db_obj_tbls($currDB_obj);
		
		// Member file data
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		
		// Compose from db
		$get_mem_data = array();
		$all_mems = $tbs_obj[0]->find_all();
		while($rec = $currDB_obj->get_selectedResults($all_mems)){
			$comp_data = comp_mem_file_data($rec['id'], $tbs_obj);
			$get_mem_data[] = array($comp_data, $rec['f_id']);
			
			move_mem($rec['id'], array(), array($comp_data["status"][3], 1), $tbs_obj);
			// print_r($comp_data["status"][3]);
			// echo "<br /><br />";
		}
		$mem_data = $objs[2]->file_data($get_mem_data, $mem_data_file, false);

	}
	
	function mem_data_toFile($mem_id, $tbs_obj){ // Save a mem data to file. Only for existing. Sort of like update
		global $objs;
		
		// Member file data
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		
		// Compose from db
		$comp_data = comp_mem_file_data($mem_id, $tbs_obj);
		
		$mem_rec_0 = $tbs_obj[0]->find_by_id($mem_id, "id");

		if($mem_rec_0->f_id == $mem_data[$mem_rec_0->f_id][1] && $mem_rec_0->id == $mem_data[$mem_rec_0->f_id][0]["id"]){
			$mem_data[$mem_rec_0->f_id][0] = $comp_data;
		}
		
		return $objs[2]->file_data($mem_data, $mem_data_file, false);
	}
	
	function get_mems_onType($get_data, $curr_state){
		global $objs;
		
		$get_mems = array();
		// print_r($curr_state);
		// echo "<br />";
		$mem_type_opt = $curr_state;
		$file_data = $get_data[0][0]; // $get_data[0] is main room & grp data
		$grp_data = $get_data[1];
		for($i=0; $i<count($file_data); $i++){
			for($j=0; $j<count($file_data[$i][0]["register"]); $j++){
				if($mem_type_opt[0] == 1 && $file_data[$i][0]["register"][$j][4] == 1){ // Active/Most Recent record
					if($file_data[$i][0]["register"][$j][3] == 1){ // Type: active only
						if($mem_type_opt[1][0] == 1){
							if($file_data[$i][0]["user"][0] > 0 && $file_data[$i][0]["user"][1] == 1){ // Admin
								$get_mems[] = $file_data[$i];
							}
						}
						if($mem_type_opt[1][1] == 1){
							if($file_data[$i][0]["user"][0] > 0 && $file_data[$i][0]["user"][1] == 2){ // Super U
								$get_mems[] = $file_data[$i];
							}
						}
						if($mem_type_opt[1][2] == 1){
							if($file_data[$i][0]["user"][0] > 0 && $file_data[$i][0]["user"][1] == 3){ // Ordinary U
								$get_mems[] = $file_data[$i];
							}
						}
						if($mem_type_opt[1][3] == 1){ // Just a member
							if($file_data[$i][0]["user"][0] == 0 && $file_data[$i][0]["user"][1] == 0){
								$get_mems[] = $file_data[$i];
							}
						}
					}
				}elseif($mem_type_opt[0] == 2 && $file_data[$i][0]["register"][$j][4] == 1){
					if($file_data[$i][0]["register"][$j][3] == 1){ // Type: active only
						if($mem_type_opt[1][0] == 1 && $file_data[$i][0]["status"][0] == 1){ // Always Present
							$get_mems[] = $file_data[$i];
						}
						if($mem_type_opt[1][1] == 1 && $file_data[$i][0]["status"][0] == 2){ // Absent a few times
							$get_mems[] = $file_data[$i];
						}
						if($mem_type_opt[1][2] == 1 && $file_data[$i][0]["status"][0] == 3){ // Absent a lot of times
							$get_mems[] = $file_data[$i];
						}
						if($mem_type_opt[1][3] == 1 && $file_data[$i][0]["status"][0] == 0){ // Always Absent
							$get_mems[] = $file_data[$i];
						}
					}
				}elseif($mem_type_opt[0] == 3 && $file_data[$i][0]["register"][$j][4] == 1){ // Active/Most Recent record
					// if($file_data[$i][0]["register"][$j][3] != 1){ // Type: inactive 0/2/3
						if($mem_type_opt[1][0] == 1 && $file_data[$i][0]["register"][$j][3] == 2){ // Manually turned off (alive)
							$get_mems[] = $file_data[$i];
						}
						if($mem_type_opt[1][1] == 1 && $file_data[$i][0]["register"][$j][3] == 3){ // Manually turned off (dead)
							$get_mems[] = $file_data[$i];
						}
						if($mem_type_opt[1][2] == 1 && $file_data[$i][0]["register"][$j][3] == 0){ // Auto turned off (alive/dead)
							$get_mems[] = $file_data[$i];
						}
					// }
				}elseif($mem_type_opt[0] == 4 && $file_data[$i][0]["register"][$j][4] == 1){ // Superiors
					if(in_array($file_data[$i][0]["id"], $grp_data[0][0][1])){
						$get_mems[] = $file_data[$i];
					}
				}elseif($mem_type_opt[0] == 5 && $file_data[$i][0]["register"][$j][4] == 1){ // Birthdays
					if($file_data[$i][0]["register"][$j][3] == 1){ // Type: active only
						// $bd_data = $objs[2]->count_down_in_month($file_data[$i][0]["dob"][0]); // Add Birthday data
						$bd_data = $file_data[$i][0]["dob"][5]; // Add Birthday data
						// if($file_data[$i][0]["dob"][3] == date("m")){ // On Month
						if($bd_data[0][0] == 1){
							if($bd_data[0][1] == 1){
								if($mem_type_opt[1][0] == 1 && $bd_data[$bd_data[0][1]][0] == 0){
									$get_mems[] = $file_data[$i]; // Day ago
								}
								if($mem_type_opt[1][1] == 1 && $bd_data[$bd_data[0][1]][0] == 1){
									$get_mems[] = $file_data[$i]; // Yesterday
								}
							}
							if($bd_data[0][1] == 2){
								if($mem_type_opt[1][2] == 1){
									$get_mems[] = $file_data[$i]; // Today
								}
							}
							if($bd_data[0][1] == 3){
								if($mem_type_opt[1][3] == 1 && $bd_data[$bd_data[0][1]][0] == 1){
									$get_mems[] = $file_data[$i]; // Tomorrow
								}
								if($mem_type_opt[1][4] == 1 && $bd_data[$bd_data[0][1]][0] == 0){
									$get_mems[] = $file_data[$i]; // Days away
								}
							}
						}
					}
				}/* elseif($mem_type_opt[0] == 6 && $file_data[$i][0]["register"][$j][4] == 1){ // Waiting
					if(in_array($file_data[$i][0]["id"], $grp_data[0][0][2][0])){
						$get_mems[] = $file_data[$i];
					}
				}elseif($mem_type_opt[0] == 7 && $file_data[$i][0]["register"][$j][4] == 1){ // Invitation
				} */else{ // Type: All
					if($mem_type_opt[1][0] == 1 && $file_data[$i][0]["register"][$j][3] == 1){ // All Actives
						$get_mems[] = $file_data[$i];
					}
					if($mem_type_opt[1][1] == 1 && $file_data[$i][0]["register"][$j][3] != 1){ // All Inactives
						$get_mems[] = $file_data[$i];
					}
				}
			}
		}
		
		return $get_mems;
	}
	
	function mem_gen_status($val, $type=0){
		$data = "";
		if($type == 1){
			switch($val){
				case 1:
					$data = 'Married';
					break;
				case 2:
					$data = 'Separated';
					break;
				case 3:
					$data = 'Divorced';
					break;
				default:
					$data = 'Single';
			}
		}else{
			$data = ($val == 'M') ? "Male" : "Female";
		}
		
		return $data;
	}
	
	# $from_lvl: [0] (lvl, grp); [1] 'presence'
	# $to_lvl: [0] (lvl, grp); [1] 'presence'
	function move_mem($id, $from_lvl, $to_lvl, $tbs_obj){
		global $objs;
		// $to_lvl = array(1, 0);
		
		// Member move/transfer history
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_2.json");
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		$from = (count($from_lvl) > 0) ? array(date("Y-m-d"), $from_lvl[0], $from_lvl[1]) : array(); // Empty: very first move. Has no from.
		$to = array(date("Y-m-d"), $to_lvl[0], $to_lvl[1]); // [2] presence: 0 'no more'; 1 'present'; 2 'waiting'
		$th_container = array(); // Transfer History
		$th_container[] = array($from, $to);

		$trans_rec_found = array(0, 0);
		for($i=0; $i<count($mem_data); $i++){
			if($mem_data[$i][0] == $id){
				$trans_rec_found[0] = 1;
				$trans_rec_found[1] = $i;
			}
		}
		if($trans_rec_found[0] == 1){
			$mem_data[$trans_rec_found[1]][1][] = $th_container;
		}else{
			$mem_data[] = array($id, $th_container);
		}


		if($to[2] == 1){ // Pressence
			$mem_rec_7 = $tbs_obj[7]->find_by_id($id, "m_id");
			$mem_rec_7->native = implode('_', $to_lvl[0]);
			$mem_rec_7->update('id');
		}

		$lvls_data = get_sel_set_lvls($objs[1]->org_id[0], $to_lvl[0])[0];
		$this_lvl = $lvls_data[0][get_lvl_i($to_lvl[0][1], $lvls_data[0])];
		$lvl_id = $this_lvl[2];
		$lvl_date = $this_lvl[1];
		
		$grp_set_file = get_lvl_path($objs[1]->org_id[0], $to_lvl[0][0].$lvl_id, $lvl_date, "", 1);
		$grp_set = $objs[2]->file_data("", $grp_set_file, true);

		$already_in = false;
		for($i=0; $i<count($grp_set); $i++){
			if($grp_set[$i][1] == $to_lvl[0][2]){ // On Grp num
				// print_r($lvls_data);
				if(count($grp_set[$i][0][0][0][0]) > 0){
					if($to_lvl[1] == 2){ // Presence
						if(!in_array($id, $grp_set[$i][0][0][0][2][0])){ // Waiting Room
							$grp_set[$i][0][0][0][2][0][] = $id;
						}else{
							$already_in = true;
						}
					}else{ // Presence: 1
						if(!in_array($id, $grp_set[$i][0][0][0][0])){ // Main Room
							$grp_set[$i][0][0][0][0][] = $id;
						}else{
							$already_in = true;
						}
					}
				}else{
					$grp_set[$i][0][0][0][0][] = $id;
				}
			}
		}

		if(!$already_in){
			$grp_set = $objs[2]->file_data($grp_set, $grp_set_file, false);
			$mem_data = $objs[2]->file_data($mem_data, $mem_data_file, false);
		}
	}
	
	# $by: if 0, return u's mem id
	# $org_id: if $by is 1, this can be 0
	function get_mem_id($id, $org_id, $tbs_obj, $by=1){
		global $objs;
		
		$mem_id = array(0, 0);
		if($by == 0){ // $id is U
			if($objs[1]->u_id != $id){ // In case the u was mistaken for another member.
				$id = $objs[1]->u_id;
			}
			$org_u = $objs[5]->findMultiple_by_id($org_id, "org_id");
			while($rec = $objs[0][0]->get_selectedResults($org_u)){
				if($rec['u_id'] == $id){
					$mem_id[0] = $rec['m_id'];
				}
			}
		}
		
		if($by == 1){ // $id is mem
			$mem_id[0] = $id;
		}
		
		$this_tbl = $tbs_obj[0]->find_by_id($mem_id[0], "id");
		$mem_id[1] = $this_tbl->f_id; // File Index
		
		return $mem_id;
	}
	
	function comp_mem_file_data($id, $tbs_obj){
		global $objs;
		
		$fields = array("id", "name", "gender", "dob", "ranks", "address", "contact", "email", "occupation", "maritalstat", "img", "status", "register");
		$fields_vals = array();
		foreach($fields as $key => $val){
			$fields_vals[$val] = get_mem_data(array($id, $tbs_obj), $key);
		}
		
		// U data
		$fields_vals["user"] = u_status($id)[0];
		
		// $values = array($id, array(name_long, name_short, name_fn, name_on, name_ln), gender, array(dob, yr, mnth, day_num, age), array(ranks), array(nation, state, city, address), occupation, mar_stat, img, status);
		
		return $fields_vals;
	}
	
	function u_status($id){
		global $objs;
		
		// U data
		$org_us = $objs[5]->findMultiple_by_id($objs[1]->org_id[0], "org_id");
		$u_status = array(array(0, 0), 0);
		while($rec = $objs[0][0]->get_selectedResults($org_us)){
			if($rec['m_id'] == $id){ // $id is mem id
				$this_u = $objs[3]->find_by_id($rec['u_id'], "id");
				$u_status[0] = array($this_u->id, $this_u->type);
				$u_status[1] = 1;
			}
		}
		
		return $u_status;
	}

	function get_uData($m_id, $org_id=0){
		global $objs;
		
		if($org_id == 0){
			$org_id = $objs[1]->org_id[0];
		}
		
		$u_id = 0;
		$org_u = $objs[5]->findMultiple_by_id($org_id, "org_id");
		while($rec = $objs[0][0]->get_selectedResults($org_u)){
			if($rec['org_id'] == $org_id && $rec['m_id'] == $m_id){
				$u_id = $rec['u_id'];
			}
		}

		$d1_d1_file = array(3, "data_2", "data_1.json");
		$d1_d1 = $objs[2]->file_data("", $d1_d1_file, true);
		
		$this_org = $objs[4]->find_by_id($org_id, "id");

		$u_data = array(array(), 0);
		for($i=1; $i<count($d1_d1); $i++){
			if($this_org->u_room == $d1_d1[$i][1]){ // On U-Room
				for($j=0; $j<count($d1_d1[$i][0]); $j++){
					$each_u = $d1_d1[$i][0][$j];
					if($each_u[1] == $u_id){
						$email = implode('', $objs[2]->enc_dec_str($each_u[0][0], false, 6, 3));
						$contact = implode('', $objs[2]->enc_dec_str($each_u[0][1], false, 6, 3));
						$get_data = implode('', $objs[2]->enc_dec_str($each_u[0][2], false, 6, 3)); // Here for password
						$u_data[0] = array(array($email, $contact, $get_data), $each_u[1]);
						$u_data[1] = 1; // Was found
					}
				}
			}
		}
		// print_r($u_data[0]);

		return $u_data;
	}
	
	function get_mem_data($data, $key){
		global $objs;
		
		// $by_field = ($key > 0) ? "m_id" : "id";
		$which = 0;
		if($key == 0){ // Id
			$by_field = "id";
		}
		if($key == 1){ // Name
			$by_field = "m_id";
			$which = 1;
		}
		if($key == 2){ // Gender
			$by_field = "id";
			$key = 0;
			$which = 2;
		}
		if($key == 3){ // dob
			$by_field = "id";
			$key = 0;
			$which = 3;
		}
		if($key == 4){ // Ranks
			$by_field = "id";
			$key = 0;
			$which = 4;
		}
		if($key == 5){ // Residence
			$by_field = "m_id";
			$key = 5;
			$which = 5;
		}
		if($key == 6){ // Contact
			$by_field = "m_id";
			$key = 3;
			$which = 6;
		}
		if($key == 7){ // Email
			$by_field = "m_id";
			$key = 4;
			$which = 7;
		}
		if($key == 8){ // Occupation
			$by_field = "id";
			$key = 0;
			$which = 8;
		}
		if($key == 9){ // Mar_Stat
			$by_field = "id";
			$key = 0;
			$which = 9;
		}
		if($key == 10){ // Img
			$by_field = "m_id";
			$key = 8;
			$which = 10;
		}
		if($key == 11){ // Status
			$by_field = "m_id";
			$key = 7;
			$which = 11;
		}
		if($key == 12){ // Register
			$by_field = "m_id";
			$key = 6;
			$which = 12;
		}
		
		$this_data = array();
		if($key == 3 || $key == 4){ // Contacts & Emails
			$currDB_obj = $objs[0][$objs[1]->org_id[1]];
			// $tbs_obj = db_obj_tbls($currDB_obj);
			$field = ($key == 3) ? "contact" : "email";
			
			$mem_conts = $data[1][$key]->findMultiple_by_id($data[0], $by_field);
			while($rec = $currDB_obj->get_selectedResults($mem_conts)){
				$this_data[] = array($rec['id'], $rec[$field], $rec['active']);
			}
		}elseif($key == 6){
			$currDB_obj = $objs[0][$objs[1]->org_id[1]];
			$register = $data[1][$key]->findMultiple_by_id($data[0], $by_field);
			while($rec = $currDB_obj->get_selectedResults($register)){
				$this_data[] = array($rec['id'], $rec['date'], $rec['taken_by'], $rec['type'], $rec['active']);
			}
		}else{
			$this_data = $data[1][$key]->find_by_id($data[0], $by_field);
		}
		
		$get_data = array();
		$img_path = "domains".DS.org_data($objs[1]->org_id[0])[1].DS."data_8";
		switch($which){
			case 0:
				$get_data = $this_data->id;
				break;
			case 1:
				$name_1 = $this_data->f_name." ";
				$name_1 .= (!empty($this_data->o_name)) ? $this_data->o_name." " : "";
				$name_1 .= $this_data->l_name;
				$get_data = array($name_1, $name_1, $this_data->f_name, $this_data->o_name, $this_data->l_name);
				break;
			case 2:
				$get_data = $this_data->gender;
				break;
			case 3:
				$get_data = array($this_data->dob, $objs[2]->ageFrom_dob($this_data->dob), date("Y", strtotime($this_data->dob)), date("m", strtotime($this_data->dob)), date("d", strtotime($this_data->dob)), $objs[2]->count_down_in_month($this_data->dob));
				break;
			case 4:
				$get_data = array();
				break;
			case 5:
				$get_data = array($this_data->nation, $this_data->state_province, $this_data->city, $this_data->h_address);
				break;
			case 6:
				$get_data = $this_data;
				break;
			case 7:
				$get_data = $this_data;
				break;
			case 8:
				$get_data = $this_data->occupation;
				break;
			case 9:
				$get_data = $this_data->marital_status;
				break;
			case 10:
				$get_data = array($img_path.DS.$this_data->l_name, $img_path.DS.$this_data->m_name, $img_path.DS.$this_data->s_name);
				break;
			case 11:
				$get_data = array($this_data->status, $this_data->auto_off, $this_data->data_progress, explode('_', $this_data->native));
				break;
			case 12:
				$get_data = $this_data;
				break;
			/* default;
				echo "mango"; */
		}
		
		return $get_data;
	}

	function arr_equal($arr_1, $arr_2, $n=0){
		if(count($arr_1) != count($arr_2))
			return false;
		
		if($n < count($arr_1)){
			if($arr_1[$n] != $arr_2[$n]){
				return false;
			}else{
				return arr_equal($arr_1, $arr_2, $n+=1);
			}
		}else{
			return true;
		}
	}
	
	# $value: 0/1/2 'All/Actives/Inactives' when $type[0] = 0; 0/1 'Each Color Value' when $type[0] = 1
	# $type: [0] Selected Side; 0 'All/Actives/Inactives', 1 Mem Segregation 'Color Groups'
	# $type: [1] Equal to length of Selected State 'All/Actives/Inactives'. Only used when $type[0] = 1'Color Groups'
	# $type: [2] Various colors value in selected $type[1]
	# mems_disp_state(0/1/2, array(0), 1) // Set Selected State
	# mems_disp_state(0/1, array(1, 0<=Selected State, 0<=Color Groups), 1) // Set Color Groups
	# mems_disp_state(0, array(0), 0) // Call both Selected State & Segregation
	function mems_disp_state($value, $type=array(0), $mode=0){
		if($mode == 1){
			if($type[0] == 0){
				$cookie_name = "m-l-s-0";
				$cookie_value = $value;
				
				$sel_state = $value;
			}
			if($type[0] == 1){
				$cookie_name = "m-l-s-1-".$type[1]."-".$type[2];
				$cookie_value = $value;
				
				// $sel_state = $_COOKIE["m-l-s-0"];
				$sel_state = $type[1];
			}
			// echo "We came here..".", ".$cookie_name.", ".$type[0];
			// print_r($sel_state);
						// echo "<br />";
			// setcookie($cookie_name, $cookie_value, time() + (86400 * 30), 'SameSite=None', "/"); // 86400 is the number of seconds a day. 86400 = 1 day
			setcookie($cookie_name, $cookie_value, time() + (86400 * 30), "/"); // 86400 is the number of seconds a day. 86400 = 1 day
			
			$len = 1; // Superiors
			if($sel_state == 0){ // All
				$len = 2;
			}elseif($sel_state == 1){ // Actives
				$len = 4;
			}elseif($sel_state == 2){ // Inactives
				$len = 3;
			}
			
			$states = array($sel_state, array());
			for($i=0; $i<$len; $i++){
				$states[1][] = ($type[0] == 1 && $i == $type[2]) ? $value : $_COOKIE["m-l-s-1-".$sel_state."-".$i];
			}
			
			return $states;
		}else{
			if(!isset($_COOKIE["m-l-s-0"])){
				mems_disp_state(0, array(0), 1);
			}
			for($i=0; $i<4; $i++){
				$len = 1; // Superiors
				if($i == 0){ // All
					$len = 2;
				}elseif($i == 1){ // Actives
					$len = 4;
				}elseif($i == 2){ // Inactives
					$len = 3;
				}
				
				for($j=0; $j<$len; $j++){
					// echo $j;
					// echo "<br />";
					if(!isset($_COOKIE["m-l-s-1-".$i."-".$j])){
						// echo "m-l-s-1-".$i."-".$j.", not set";
						// echo "<br />";
						mems_disp_state(1, array(1, $i, $j), 1);
					}
				}
			}
			
			$len = 1; // Superiors
			if($_COOKIE["m-l-s-0"] == 0){ // All
				$len = 2;
			}elseif($_COOKIE["m-l-s-0"] == 1){ // Actives
				$len = 4;
			}elseif($_COOKIE["m-l-s-0"] == 2){ // Inactives
				$len = 3;
			}
			
			$states = array($_COOKIE["m-l-s-0"], array());
			for($i=0; $i<$len; $i++){
				$states[1][] = $_COOKIE["m-l-s-1-".$_COOKIE["m-l-s-0"]."-".$i];
			}
			
			return $states;
		}
	}
	
	function org_data($id){
		global $objs;
		
		$this_org = $objs[4]->find_by_id($id, "id");
		$db_name = "org_".$this_org->id.$this_org->u_room;
		$file_name = "dom_".$this_org->id.$this_org->u_room;
		
		return array($db_name, $file_name);
	}
	
	function who_is_this($tbs_obj, $id){ // Is this the Admin or just a member
		global $objs;
		
		$this_org = $objs[4]->find_by_id($objs[1]->org_id[0], "id");
		
		$d1_d1_file = array(3, "data_2", "data_1.json");
		$d1_d1 = $objs[2]->file_data("", $d1_d1_file, true);
		$new_d1_d1 = array();
		for($i=1; $i<count($d1_d1); $i++){
			$new_d1_d1[] = $d1_d1[$i];
		}
		
		$first_u = array(0, "", "");
		
		$mem_id = get_mem_id($objs[1]->u_id, $objs[1]->org_id[0], $tbs_obj, 0);
		$all_mem = $tbs_obj[0]->find_all();
		if($objs[0][0]->get_numOFrows($all_mem) == 1 && $mem_id[0] == $id){
			for($i=0; $i<count($new_d1_d1); $i++){
				if($new_d1_d1[$i][1] == $this_org->u_room){ // On U room
					for($j=0; $j<count($new_d1_d1[$i][0]); $j++){
						if($new_d1_d1[$i][0][$j][1] == $objs[1]->u_id){ // On U id
							$email = implode('', $objs[2]->enc_dec_str($new_d1_d1[$i][0][$j][0][0], false, 6, 3)); // Decode before;
							$contact = implode('', $objs[2]->enc_dec_str($new_d1_d1[$i][0][$j][0][1], false, 6, 3)); // Decode before;
							$first_u = array(1, $email, $contact);
						}
					}
				}
			}
		}
		
		return $first_u;
	}
	
	function getLocal_labelId_4Subscribed($this_grp, $subscribedLab_id){
		$lab_id = 0;
		for($i=1; $i<count($this_grp); $i++){
			if($this_grp[$i][0][0][0][0][0] == 2 && $this_grp[$i][0][0][0][0][1] == $subscribedLab_id){ // Subscribed Label
				$lab_id = $this_grp[$i][1];
			}
		}

		return $lab_id;
	}
	
	function get_lvl_grp_1($sel_lvl, $org_id=0){ // The Group
		global $objs;
		
		if($org_id == 0){
			$org_id = $objs[1]->org_id[0];
		}

		// print_r($sel_lvl);
		$lvl_fromSet = get_lvlSet_tree($sel_lvl, $objs[1]->org_id[0]);
		$grp_set = $lvl_fromSet[0];

		$grp_data = array();
		
		if(count($grp_set[0]) > 0){
			// print_r($sel_lvl);
			for($i=0; $i<count($grp_set[0]); $i++){
				if($grp_set[0][$i][1] == $sel_lvl[2]){ // On grp num
					// $grp_data = $grp_set[0][$i][0];
					$grp_data = $grp_set[0][$i];
				}
			}
		}

		return array($grp_data, $grp_set, $lvl_fromSet[1], $lvl_fromSet[2]);
	}

	function get_lvlSet_tree($sel_lvl, $org_id){
		global $objs;
		
		# Lvl
		$lvls_data = get_sel_set_lvls($org_id, $sel_lvl);
		$this_lvl = $lvls_data[0][0][get_lvl_i($sel_lvl[1], $lvls_data[0][0])];
		$lvl_id = $this_lvl[2];
		$lvl_date = $this_lvl[1];
		
		# Grp
		// $grp_set_file = get_lvl_path($org_id, $sel_lvl[0].$lvl_id, $lvl_date, "", 1);
		// $grp_set = $objs[2]->file_data("", $grp_set_file, true);
		$grp_set = get_sel_lvl($sel_lvl, $this_lvl, $org_id);

		// return array(array($grp_set, $grp_set_file), $lvls_data[0], $lvls_data[1]); // $lvls_data[0]: all levels in sel set; $lvls_data[1]: all sets
		return array($grp_set, $lvls_data[0], $lvls_data[1]); // $lvls_data[0]: all levels in sel set; $lvls_data[1]: all sets
	}

	function get_sel_lvl($sel_lvl, $lvl_data, $org_id=0){
		global $objs;

		if($org_id == 0){
			$org_id = $objs[1]->org_id[0];
		}
		
		$grp_set_file = get_lvl_path($org_id, $sel_lvl[0].$lvl_data[2], $lvl_data[1], "", 1);
		$grp_set = $objs[2]->file_data("", $grp_set_file, true);

		return array($grp_set, $grp_set_file);
	}
	
	function get_lvl_grp($sel_lvl, $mem_data, $native, $tbs_obj, $org_id){ // Members In Group Data
		global $objs;
		
		# Lvl
		$lvls_data = get_sel_set_lvls($org_id, $sel_lvl)[0];
		$this_lvl = $lvls_data[0][get_lvl_i($sel_lvl[1], $lvls_data[0])];
		$lvl_id = $this_lvl[2];
		$lvl_date = $this_lvl[1];
		
		# Grp
		$grp_set_file = get_lvl_path($org_id, $sel_lvl[0].$lvl_id, $lvl_date, "", 1);
		$grp_set = $objs[2]->file_data("", $grp_set_file, true);
		$this_grp = array();
		$get_data = array();
		$other_data = array(array(), array()); // [0] Waiting, [1] Visitors
		if(count($grp_set) > 0){
			for($i=0; $i<count($grp_set); $i++){
				if($grp_set[$i][1] == $sel_lvl[2]){ // On grp num
					$this_grp = $grp_set[$i][0];
					$main_room = $this_grp[0][0][0]; // $this_grp: [0] Mother Grp; [1 - n-1] Sub/Children/Costum Grps under mother grp.
					
					// echo "<br />";
					// print_r($main_room);
					for($j=0; $j<count($main_room); $j++){
						$mem_rec_0 = $tbs_obj[0]->find_by_id($main_room[$j], "id");
						if($native == 1){
							$status = $mem_data[$mem_rec_0->f_id][0]["status"][3];
							if($objs[2]->arr_equal($status, $sel_lvl)){
								$get_data[] = $mem_data[$mem_rec_0->f_id];
							}
						}elseif($native == 2){
							$status = $mem_data[$mem_rec_0->f_id][0]["status"][3];
							if(!$objs[2]->arr_equal($status, $sel_lvl)){
								$get_data[] = $mem_data[$mem_rec_0->f_id];
							}
						}else{
							$get_data[] = $mem_data[$mem_rec_0->f_id];
						}
					}
					for($j=0; $j<count($this_grp[0][0][2][0]); $j++){ // Waiting
						$mem_rec_0 = $tbs_obj[0]->find_by_id($this_grp[0][0][2][0][$j], "id");
						$other_data[0][] = $mem_data[$mem_rec_0->f_id];
					}
				}
			}
		}
		
		return array(array($get_data, $other_data), $this_grp);
	}
	
	function get_sel_mem($this_mem_data, $mem_id){
		global $objs;
		
		$get_data = array();
		// if($this_mem_data[0]['id'] == $mem_id[0]){ // On mem id
		if($this_mem_data[0]['id'] == $mem_id){ // On mem id
			$this_mem_data[0]["dob"][] = $objs[2]->count_down_in_month($this_mem_data[0]["dob"][0]); // Add Birthday data
			// print_r($this_mem_data[0]["dob"]);
			$get_data = $this_mem_data;
		}
		
		return $get_data;
	}
	
	function display_birthday($data){
		global $objs;
		
		$bd_mess = array("", "");
		if($data[0][0] == 1){
			if($data[0][1] == 1){
				if($data[$data[0][1]][0] == 1){
					$bd_mess[0] .= "Yesterday, ".$data[4][0];
					$bd_mess[0] .= " was your Birthday.";
					
					$bd_mess[1] = "birthday-1-1";
				}else{
					$passed_suffix = ($data[$data[0][1]][1] == 1) ? "" : "s";
					$bd_mess[0] .= "Your Birthday was ".$data[$data[0][1]][1];
					$bd_mess[0] .= " day".$passed_suffix." ago.";
					$bd_mess[0] .= " On ".$data[4][0].".";
					
					$bd_mess[1] = "birthday-1-2";
				}
			}
			if($data[0][1] == 2){
				$bd_mess[0] .= "Hurray!!! Today, ";
				$bd_mess[0] .= $data[4][0]." is your Birthday...";
				$bd_mess[0] .= "Congratulations!! ";
				$bd_mess[0] .= "<em>You're ".$data[4][1]." years old.</em>";
				
				$bd_mess[1] = "birthday-2";
			}
			if($data[0][1] == 3){
				if($data[$data[0][1]][0] == 1){
					$bd_mess[0] .= "Tomorrow, ".$data[4][0];
					$bd_mess[0] .= " is your Birthday..!!";
					
					$bd_mess[1] = "birthday-2-1";
				}else{
					$coming_suffix = ($data[$data[0][1]][1] == 1) ? "" : "s";
					$bd_mess[0] .= $data[$data[0][1]][1]." day".$coming_suffix;
					$bd_mess[0] .= " remaining to your Birthday..";
					$bd_mess[0] .= " On ".$data[4][0];
					
					$bd_mess[1] = "birthday-2-2";
				}
			}
		}
		
		return $bd_mess;
	}
	
	function get_from_iOne($in_data){
		$out_data = array();
		for($i=1; $i<count($in_data); $i++){
			$out_data[] = $in_data[$i];
		}
		
		return $out_data;
	}

	function get_org_letterHeading($sel_lvl=array()){
		global $objs;
		
		if(count($sel_lvl) == 0){
			$sel_lvl = $objs[1]->org_id[2];
		}

		$this_org = $objs[4]->find_by_id($objs[1]->org_id[0], "id");
		$org_name = implode('', $objs[2]->enc_dec_str($this_org->ref_name, false, 6, 3)); // Decode before;

		$this_data = get_lvl_grp_1($sel_lvl, $objs[1]->org_id[0]);
		$grp_set = $this_data[1];
		$grp_i = get_lvl_i($sel_lvl[2], $grp_set[0], 1);
		$lvl_set = $this_data[2];
		$lvl_set_i = get_lvl_i($sel_lvl[1], $lvl_set[0]);
		
		$set_i = get_lvl_i($sel_lvl[0], $this_data[3][0]);
		$get_lvls = array($this_data[3][0][$set_i][0]);
		for($i=1; $i<count($this_data[2][0])-1; $i++){
			// print_r($this_data[2][0][$i]);
			// echo "<br />";
			if($this_data[2][0][$i][0] != $lvl_set[0][$lvl_set_i][0]){
				$get_lvls[] = $this_data[2][0][$i][0];
			}else{
				break;
			}
		}
		$lvl_grp_name = $lvl_set[0][$lvl_set_i][0].": ".$grp_set[0][$grp_i][0][0][1][0][0]." ".$grp_set[0][$grp_i][1];

		// return array($org_name, $lvl_grp_name);
		return array($org_name, $get_lvls, $lvl_grp_name, $sel_lvl);
	}
	
	function get_org_letterHeading_2($this_grp, $sel_lvl=array(array(), 0)){
		global $objs;
		
		if(count($sel_lvl[0]) == 0){
			$sel_lvl[0] = array($objs[1]->org_id[2], 0);
		}

		$this_org = $objs[4]->find_by_id($objs[1]->org_id[0], "id");
		$org_name = implode('', $objs[2]->enc_dec_str($this_org->ref_name, false, 6, 3)); // Decode before;
		
		$getLvls = array($org_name, array(), "", array("", ""), array());
		// for($m=1; $m<count($lvl_set[0]); $m++){
		for($m=1; $m<count($this_grp[2][0]); $m++){
			// if($lvl_set[0][$m][2] <= $sel_lvl[0][1]){
			if($this_grp[2][0][$m][2] <= $sel_lvl[0][1]){
				// $getLvls[1][] = $lvl_set[0][$m];
				$getLvls[1][] = $this_grp[2][0][$m][0];
			}
		}
		$getLvls[2] = $getLvls[1][count($getLvls[1])-1].": ".$this_grp[0][0][0][1][0][0]." ".$this_grp[0][1];
		array_splice($getLvls[1], count($getLvls[1])-1, 1);
		if(is_array($sel_lvl[1])){
			$loc_labId = getLocal_labelId_4Subscribed($this_grp[0][0], $sel_lvl[1][0]);
			for($m=1; $m<count($this_grp[0][0]); $m++){
				if($this_grp[0][0][$m][1] == $loc_labId){
					$getLvls[3][0] = $this_grp[0][0][$m][0][1]["label"];
					for($n=0; $n<count($this_grp[0][0][$m][0][1]["grp_arr"]); $n++){
						if($this_grp[0][0][$m][0][1]["grp_arr"][$n][3] == $sel_lvl[1][1]){
							$getLvls[3][1] = $this_grp[0][0][$m][0][1]["grp_arr"][$n][0];
						}
					}
				}
			}
		}
		$getLvls[4] = $sel_lvl;

		return $getLvls;
	}

	function display_mem_state($curr_action, $type=0){
		$u_pref = u_prefs();
		$curr_state = array($u_pref[1][0][0], $u_pref[1][0][1][$u_pref[1][0][0]]);
		if($type == 1){
			$u_pref[1][0][0] = $curr_action[0];
			$u_pref[1][0][1][$u_pref[1][0][0]] = $curr_action[1];
			$u_pref = u_prefs($u_pref);
			$curr_state = array($u_pref[1][0][0], $u_pref[1][0][1][$u_pref[1][0][0]]);
		}

		return array($curr_state, $u_pref[1][0][1]);
	}
	
	



	# LEVELS HERE
	function establish_lvl_grp($data_pair, $org_id, $type=array(array(0, 0), array(array(1, 1, 0), ""))){
		global $objs;
		
		$date = date("Y-m-d");
		if($type[0][0] == 0){ // Set
			$lvls_set_file = array(1, array(org_data($org_id)[1], "data_1", "data_1"), "data_1.json");
			$lvls_set = $objs[2]->file_data("", $lvls_set_file, true);
			if($type[0][1] == 0){ // New
				if($type[1][1] == ""){
					$type[1][1] = "My New Level Set";
				}
				$lvls_set[0][0] += 1;
				// $set_num = count($lvls_set);
				$type[1][0][0] = $lvls_set[0][0];
				// $lvls_set[] = array("Levels Set ".$set_num, date("Y-m-d"), $set_num);
				$lvls_set[] = array($type[1][1], date("Y-m-d"), $lvls_set[0][0]);
				
				// Create corresponding lvls file
				$data_pair[1] = get_lvl_path($org_id, $lvls_set[0][0], "", "");
				$data_pair[0] = $objs[2]->file_data(array(array(0)), $data_pair[1], false);
				
				// Apply corresponding lvl action
				$data_pair[0] = establish_lvl_grp($data_pair, $org_id, array(array(1, 0), array($type[1][0], "")))[0];
			}else{
				$lvls_set[get_lvl_i($type[1][0][0], $lvls_set)][0] = $type[1][1];
			}
			$lvls_set = $objs[2]->file_data($lvls_set, $lvls_set_file, false);
		}

		if($type[0][0] == 1){ // Lvl
			if($type[0][1] == 0){ // New
				if($type[1][1] == ""){
					$type[1][1] = "My New Level";
				}
				$data_pair[0][0][0] += 1;
				$grp_num = 0;
				$sub_grp_num = 0;
				$type[1][0][1] = $data_pair[0][0][0];
				
				// Create corresponding grps file
				$grp_set_file = get_lvl_path($org_id, $type[1][0][0].$type[1][0][1], $date, "", 1);
				$grp_set = $objs[2]->file_data(array(), $grp_set_file, false); // Grps file
				
				// Add corresponding lvl data
				// $data_pair[0][] = array($type[1][1], $date, $data_pair[0][0][0], $grp_num);
				$data_pair[0][] = array($type[1][1], $date, $data_pair[0][0][0], $grp_num, $sub_grp_num);

				$data_pair[0] = establish_lvl_grp($data_pair, $org_id, array(array(2, 0), array($type[1][0], "")))[0]; // Create a new grp.
			}else{ // Existing
				$data_pair[0][get_lvl_i($type[1][0][1], $data_pair[0])][0] = $type[1][1];
			}
		}
		
		if($type[0][0] == 2){ // Grp
			$lvl_i = get_lvl_i($type[1][0][1], $data_pair[0]);
			$this_lvl = $data_pair[0][$lvl_i];
			$lvl_id = $this_lvl[2];
			$lvl_date = $this_lvl[1];
			
			// Get corresponding grps file
			$grp_set_file = get_lvl_path($org_id, $type[1][0][0].$lvl_id, $lvl_date, "", 1);
			$grp_set = $objs[2]->file_data("", $grp_set_file, true); // Grps file
			
			if($type[0][1] == 0){ // New
				if($type[1][1] == ""){
					$type[1][1] = "My New Group";
				}
				$data_pair[0][$lvl_i][3] += 1;
				$grp_num = $data_pair[0][$lvl_i][3];
				
				# [0]: Mother Grp. All elements to follow from [1] going will be custom/children/sub grps under the mother grp.
				$mother_grp = array(array(array(), array(), array(array(), array())), array(array($type[1][1], $date), array(), array(array(), array())));
				
				$grp_data = array(array($mother_grp), $grp_num); // [0][0] Mother Grp; [0][1 - n-1] Children/Sub/Costum Grps that falls under Mother Grp
				
				$grp_set[] = $grp_data;
			}else{ // Existing
				$grp_set[get_lvl_i($type[1][0][2], $grp_set, 1)][0][0][1][0][0] = $type[1][1];
			}
			$grp_set = $objs[2]->file_data($grp_set, $grp_set_file, false);
			// print_r($grp_set);
		}
		$data_pair[] = $type[1][0];

		return $data_pair;
	}

	function get_sel_set_lvls($org_id, $sel_lvl){
		global $objs;

		$lvls_set_file = array(1, array(org_data($org_id)[1], "data_1", "data_1"), "data_1.json");
		$lvls_set = $objs[2]->file_data("", $lvls_set_file, true);
		$this_set = $lvls_set[get_lvl_i($sel_lvl[0], $lvls_set)];
		
			// print_r($this_set);
		$lvls_data_file = get_lvl_path($org_id, $this_set[2], "", "");
		
		return array(array($objs[2]->file_data("", $lvls_data_file, true), $lvls_data_file), array($lvls_set, $lvls_set_file));
	}

	function get_lvl_path($org_id, $id, $date, $name, $type=0){
		global $objs;
		
		if($type == 1){ // Levels Set & Grps
			$lvl_name = $objs[2]->compose_name($id, $date, $name);
			$lvl_path = array(1, array(org_data($org_id)[1], "data_1", "data_1"), $lvl_name.".json");
		}else{ // Levels Set file
			$set_name = implode('', $objs[2]->enc_dec_str("levelsset{$id}", true, 6, 3)); // Encode before;
			$lvl_path = array(1, array(org_data($org_id)[1], "data_1", "data_1"), $set_name.".json");
		}
		
		return $lvl_path;
	}

	function map_lvls_tree($org_id, $sel_lvl, $lvl_bef_aft, $lvls_data){
		global $objs;
		
		$curr_i = get_lvl_i($sel_lvl[1], $lvls_data);
		// $this_lvl = $lvls_data[$curr_i];
		$lvl_id = $lvls_data[$curr_i][2];
		$lvl_date = $lvls_data[$curr_i][1];

		$grp_set_curr_file = get_lvl_path($org_id, $sel_lvl[0].$lvl_id, $lvl_date, "", 1); // Get lvl file
		$grp_set_curr = $objs[2]->file_data("", $grp_set_curr_file, true);
		$curr_grp_i = get_lvl_i($sel_lvl[2], $grp_set_curr, 1);
		$curr_grp = $grp_set_curr[$curr_grp_i];
		// echo "<br />";
		
		for($i=0; $i<count($lvl_bef_aft[0]); $i++){ // Lvl before
			if($lvl_bef_aft[0][$i][1] == 0){ // Unmap
				$val_exist = $objs[2]->val_exist_1($lvl_bef_aft[0][$i][0], $grp_set_curr[$curr_grp_i][0][0][1][2][0]);
				if($val_exist[0] == 1){
					array_splice($grp_set_curr[$curr_grp_i][0][0][1][2][0], $val_exist[1], 1);
				}
			}else{ // Map
				if(!in_array($lvl_bef_aft[0][$i][0], $grp_set_curr[$curr_grp_i][0][0][1][2][0])){
					$grp_set_curr[$curr_grp_i][0][0][1][2][0][] = $lvl_bef_aft[0][$i][0];
				}
			}
		}
		
		$children = array();
		if($curr_i+1 <= count($lvls_data)-1){ // Then Next level is available
			// print_r(count($lvls_data));
			// $this_lvl = $lvls_data[$curr_i+1];
			$lvl_id = $lvls_data[$curr_i+1][2];
			$lvl_date = $lvls_data[$curr_i+1][1];
	
			$grp_set_aft_file = get_lvl_path($org_id, $sel_lvl[0].$lvl_id, $lvl_date, "", 1); // Get lvl file
			$grp_set_aft = $objs[2]->file_data("", $grp_set_aft_file, true);
	
			for($i=0; $i<count($lvl_bef_aft[1]); $i++){ // Lvl after
				$this_grp_i = get_lvl_i($lvl_bef_aft[1][$i][0], $grp_set_aft, 1);
				if($lvl_bef_aft[1][$i][1] == 0){
					$val_exist = $objs[2]->val_exist_1($curr_grp[1], $grp_set_aft[$this_grp_i][0][0][1][2][0]);
					if($val_exist[0] == 1){
						array_splice($grp_set_aft[$this_grp_i][0][0][1][2][0], $val_exist[1], 1);
					}
				}else{
					if(!in_array($curr_grp[1], $grp_set_aft[$this_grp_i][0][0][1][2][0])){
						$grp_set_aft[$this_grp_i][0][0][1][2][0][] = $curr_grp[1];
					}
				}
			}
			for($i=0; $i<count($grp_set_aft); $i++){
				if(in_array($curr_grp[1], $grp_set_aft[$i][0][0][1][2][0])){
					$children[] = $curr_grp[1];
				}
			}
			$grp_set_aft = $objs[2]->file_data($grp_set_aft, $grp_set_aft_file, false);		
		}
		$parent = $grp_set_curr[$curr_grp_i][0][0][1][2][0];
		$mapping_history = array($parent, $children, array(date("Y-m-d"), array())); // Last array: approved by
		// echo "<br />";
		$grp_set_curr[$curr_grp_i][0][0][1][2][1][] = $mapping_history;
		
		$grp_set_curr = $objs[2]->file_data($grp_set_curr, $grp_set_curr_file, false);
	}

	function get_lvl_i($number, $incoming_data, $type=0){
		$this_i = 0;
		if($type == 1){ // Grps
			for($i=0; $i<count($incoming_data); $i++){
				if($incoming_data[$i][1] == $number){
					$this_i = $i;
				}
			}
		}else{ // Lvls Set & Lvls
			for($i=1; $i<count($incoming_data); $i++){
				if($incoming_data[$i][2] == $number){
					$this_i = $i;
				}
			}
		}

		return $this_i;
	}

	/* function get_grp_data($sel_lvl, $org_id){
		global $objs;

		# Lvl
		$lvls_data_file = get_lvl_path($org_id, $sel_lvl[0], "", "");
		$lvls_data = $objs[2]->file_data("", $lvls_data_file, true);
		// $this_lvl = $lvls_data[$lvl_grp[0]];
		$this_lvl = $lvls_data[get_lvl_i($sel_lvl[1], $lvls_data)];
		$lvl_id = $this_lvl[2];
		$lvl_date = $this_lvl[1];
		
		# Grp
		$grp_set_file = get_lvl_path($org_id, $sel_lvl[0].$lvl_id, $lvl_date, "", 1);
		$grp_set = $objs[2]->file_data("", $grp_set_file, true);
		$this_grp = array();
		if(count($grp_set) > 0){
			$this_grp = $grp_set[get_lvl_i($sel_lvl[2], $grp_set, 1)];
		}

		return array($this_lvl, $this_grp);
	} */

	function remove_grp_assoc_funcs($sel_lvl, $org_id, $max_absent, $tbs_obj, $lvls_data){
		global $objs;

		// ATTENDANCE
		// The last 0 stands for '0/array(0, 0)' mother/children grp
		$lvl_name = comp_control_filename($sel_lvl);
		$att_data_file = array(1, array(org_data($org_id)[1], "data_2"), $lvl_name."_data.json");
		$att_data = $objs[2]->file_data("", $att_data_file, true);

		$new_att_data = get_from_iOne($att_data);
		$all_days = array();
		for($j=0; $j<count($new_att_data); $j++){
			$all_days[] = array(array($new_att_data[$j][0], array()), 0); // 0: Remove by day, 1: Remove by column/session
		}
		
		if(count($all_days) > 0){
			// $active_att = att_remove(array($sel_lvl, 0), $all_days);
			$active_att = att_remove($sel_lvl, $all_days);
			$monitor = (in_array(1, $active_att)) ? 1 : 0; // Attendance removed were active ones
			if($monitor == 1){ // Perform only under mother group
				// mems_activity_engine(array($sel_lvl, 0), $objs[2]->reverse_arr($new_att_data), $max_absent, $tbs_obj);
				mems_activity_engine($sel_lvl, $objs[2]->reverse_arr($new_att_data), $max_absent, $tbs_obj);
			}
		}

		// ALSO REMOVE MAPPED FROM BEFORE & AFTER LVLS
		// $this_lvl_i = get_lvl_i($sel_lvl[1], $lvls_data);
		$this_lvl_i = get_lvl_i($sel_lvl[0][0][1], $lvls_data);
		if($this_lvl_i+1 < count($lvls_data)){ // After/Children
			$this_lvl_i += 1;
			// $aft = $sel_lvl;
			$aft = $sel_lvl[0][0];
			$aft[1] = $lvls_data[$this_lvl_i][2];
			$this_lvl_grp = get_lvl_grp_1($aft, $org_id);

			$prep_map_grp = array(array(), array());
			for($j=0; $j<count($this_lvl_grp[1][0]); $j++){
				$prep_map_grp[1][] = array($this_lvl_grp[1][0][$j][1], 0);
			}
			map_lvls_tree($org_id, $sel_lvl, $prep_map_grp, $lvls_data);
		}
	}




	
	
	function comp_control_filename($all_lvls, $date="", $type=0){
		$name = "";
		// print_r($all_lvls);
		// echo "<br />";
		for($i=0; $i<count($all_lvls); $i++){
			$name .= implode('', $all_lvls[$i][0])."_";
		}
		$last_lvl = $all_lvls[count($all_lvls)-1];
		$name .= (is_array($last_lvl[1])) ? implode('', $last_lvl[1]) : $last_lvl[1];
		if($type == 1){ // Append date
			$date = ($date == "" || empty($date)) ? date("Y-m-d") : $date;
			$name .= "_".str_replace("-", "", date("Y-m", strtotime($date)));
		}
		
		return $name;
	}
	
	
	function gen_data_controlFile($dir, $date){
		global $objs;
		
		// print_r($dir);
		// echo "<br />";
		$dirs = array(org_data($objs[1]->org_id[0])[1]);
		if(is_array($dir[0])){
			$dirs = array_merge($dirs, $dir[0]);
		}else{
			$dirs[] = $dir[0];
		}
		// $data_file = array(1, array(org_data($objs[1]->org_id[0])[1], $dir[0]), $dir[1]."_data.json");
		$data_file = array(1, $dirs, $dir[1]."_data.json");
		$save = 0;
		// if(!$objs[2]->fileExists(1, array(org_data($objs[1]->org_id[0])[1], $dir[0]), $dir[1]."_data.json")){ // The file does not exist
		if(!$objs[2]->fileExists(1, $dirs, $dir[1]."_data.json")){ // The file does not exist
			$data = array(array(1), array($date, 1));
			$save = 1;
		}else{
			$data = $objs[2]->file_data("", $data_file, true);
			$date_taken = array();
			for($i=1; $i<count($data); $i++){
				// if($date == $data[$i][0]){
				if(date("Y-m-d", strtotime($date)) == date("Y-m-d", strtotime($data[$i][0]))){
					$date_taken[] = 1;
				}else{
					$date_taken[] = 0;
				}
			}
			if(!in_array(1, $date_taken)){
				$data[0][0] += 1;
				// $data[] = array($date, $data[0][0]);
				$att_dt_src_new = array($data[0]);
				$all_dates = get_from_iOne($data);
				array_unshift($all_dates, array($date, $data[0][0]));
				for($j=0; $j<count($all_dates); $j++){ // All Dates
					$att_dt_src_new[] = $all_dates[$j];
				}
				$data = $att_dt_src_new;
				
				$save = 1;
			}
		}
		
		if($save == 1){
			$data = $objs[2]->file_data($data, $data_file, false);
		}
		
		$new_att_data = array();
		for($i=1; $i<count($data); $i++){
			$new_att_data[] = $data[$i];
		}
		
		return $new_att_data;
	}
	
	
	
	
	
	
	## ATTENDANCE
	function att_get_keep_file($data, $get_data, $type=0){
		global $objs;
		
		$att_keep_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $data[1].".json");
		if($type == 1){ // Keeping file DOES NOT exist
			$att_keep = array();
		}else{ // Keeping file exists
			$att_keep = $objs[2]->file_data("", $att_keep_file, true);
		}

		$sel_day = -1; // Att index
		for($i=0; $i<count($att_keep); $i++){
			if($att_keep[$i][0][0] == $data[0][1]){ // On Day/Date
				$sel_day = $i; // Att index
			}
		}
	
		// Main / Curr section num. matches sel section num.
		$origin_path = $data[3][0];
		$origin_only = ($data[0][0][0] == 0 || $objs[2]->arr_equal($origin_path[0][0], $data[3][1][0][0]) && $objs[2]->arr_equal($origin_path[0][1], $data[3][1][0][1])) ? true : false;
		// OVERCOMERS CONFERENCE, BREAK THAT ALTAR, NIGHT OF DESTINY
		$session = 0; // Index referred to as a column
		if($data[0][2][1] < 0){ // New, get next index
			$num = 1;
			if($sel_day < 0){
				array_unshift($att_keep, array(array("", array()))); // New Att Keep. [0] Add a day data/body
				$sel_day = 0; // Att index
			}

			$sess_len = 0;
			if(count($att_keep[$sel_day][0][1]) > 0){
				$num = $att_keep[$sel_day][0][1][$sess_len][2][1]+1; // Increment the last item
			}
			$origin_identifier = [$origin_path[0], $num]; // Will fall on index 1
			
			# $att_keep[$sel_day]: [0] Heading; [1 to N-1] Body
			# $att_keep[$sel_day][0]: [0] Day/Date; [1] 'each [i] is a column': [i][0] Heading Row array(Subject, Track, Create4All), [i][1] 0/1 'progress' [i][2] Numbering
			# $att_keep[$sel_day][1 to N-1]: [0] Mem id; [1] Body Row Tally [i]=[0/1, Activeness] which when appended should match all columns
			$setOrig_path = ($objs[2]->arr_equal($origin_path[0][0], $data[3][1][0][0])) ? array() : $origin_identifier;
			$chain_controls = (count($setOrig_path) > 0) ? array(0, 0, 0) : $data[0][6]; // Turn off chain controls for Guest Grps
			$att_keep[$sel_day][0][0] = $data[0][1]; // Day/Date
			// $att_keep[$sel_day][0][1][$session] = array(array($data[0][3], $data[0][5], $data[0][6]), $data[0][4], array($setOrig_path, $num));
			array_unshift($att_keep[$sel_day][0][1], array(array($data[0][3], $data[0][5], $chain_controls), $data[0][4], array($setOrig_path, $num)));
		}else{ // Existing, get sel index
			if($sel_day < 0){
				$data[0][2][1] = $sel_day;
				
				$att_keepCheck = att_get_keep_file($data, $get_data, $type);
				$att_keep = $att_keepCheck[0];
				$sel_day = $att_keepCheck[1][0];
				$session = $att_keepCheck[1][1];
				$data[0] = $att_keepCheck[2];
			}
			if($origin_only){
				for($i=0; $i<count($att_keep[$sel_day][0][1]); $i++){
					if($att_keep[$sel_day][0][1][$i][2][1] == $data[0][2][1]){
						$session = $i;
					}
				}
			}else{
				$session = -1;
				for($i=0; $i<count($att_keep[$sel_day][0][1]); $i++){
					$origin_identifier = $att_keep[$sel_day][0][1][$i][2][0];
					if(count($origin_identifier) > 0 && $objs[2]->arr_equal($origin_path[0][0], $origin_identifier[0][0]) && $objs[2]->arr_equal($origin_path[0][1], $origin_identifier[0][1])){
						// if($origin_identifier[2] == $data[0][2][1]){ // On session
						if($origin_identifier[1] == $data[0][2][1]){ // On session
							$session = $i;
						}
					}
				}
				if($session < 0){
					$data[0][2][1] = $session;
					
					$att_keepCheck = att_get_keep_file($data, $get_data, $type);
					$att_keep = $att_keepCheck[0];
					$sel_day = $att_keepCheck[1][0];
					$session = $att_keepCheck[1][1];
					$data[0] = $att_keepCheck[2];
				}
			}
			
			$att_keep[$sel_day][0][1][$session][0] = array($data[0][3], $data[0][5], $data[0][6]); // [0] Subject; [1] Track; [2] [0] Create for All Grps [1] Create for All Sections
			$att_keep[$sel_day][0][1][$session][1] = $data[0][4]; // Saved Progress
		}

		$taken_mems = array();
		for($i=1; $i<count($att_keep[$sel_day]); $i++){
			$taken_mems[] = $att_keep[$sel_day][$i][0];
		}
		// print_r($get_data[0]);
		// echo "<br />";
		// Append or create Rows for mems that aren't taken already
		for($i=0; $i<count($get_data[0]); $i++){
			if(!in_array($get_data[0][$i], $taken_mems)){
				$row = array($get_data[0][$i], array()); // Mem id
				/* for($j=0; $j<count($att_keep[$sel_day][0][1]); $j++){ // For each sess/column
					// $row[1][] = [0, 0]; // [Mem Tally, Activeness]
					$memAtt_data = [0, 0]; // [Mem Tally, Activeness]
					// $row[1][] = [$memAtt_data, $att_keep[$sel_day][0][1][$j][2][1]];
					// array_unshift($row[1], [$memAtt_data, $att_keep[$sel_day][0][1][$j][2][1]]);
				} */
				$att_keep[$sel_day][] = $row;
			}
		}
		for($i=0; $i<count($att_keep[$sel_day][0][1]); $i++){ // For each sess/column
			$each_sess = $att_keep[$sel_day][0][1][$i];
			for($j=1; $j<count($att_keep[$sel_day]); $j++){
				$each_mem = $att_keep[$sel_day][$j];
				$taken = 0;
				for($k=0; $k<count($each_mem[1]); $k++){
					if($each_mem[1][$k][1] == $each_sess[2][1]){
						$taken = 1;
					}
				}
				if($taken == 0){
					$memAtt_data = [0, 0]; // [Mem Tally, Activeness]
					array_unshift($att_keep[$sel_day][$j][1], array($memAtt_data, $each_sess[2][1]));
					// $att_keep[$sel_day][$j][1][$i] = array($memAtt_data, $each_sess[2][1]);
				}
			}
		}

		// Only when it's not the Others but Curr Sel Path
		$sel_lab_sect = $data[0][0][1];
		if($origin_only){
			for($i=1; $i<count($att_keep[$sel_day]); $i++){
				$mem_id = $att_keep[$sel_day][$i][0];
				// $session: The particular keeping number or index 'column'. There can be multiple keeping in a day
				$mem_tally = (count($data[2]) > 0 && in_array($mem_id, $data[2])) ? 1 : 0;
				$att_keep[$sel_day][$i][1][$session][0][0] = $mem_tally; // [1] Activenes
			}
			
			$data[0][2][1] = $att_keep[$sel_day][0][1][$session][2][1];
		}

		/* print_r($data[3][1]);
		echo "<br />";
		for($i=0; $i<count($att_keep); $i++){
			for($j=0; $j<count($att_keep[$i][0][1]); $j++){
				print_r($att_keep[$i][0][1][$j]);
				echo "<br />";
				for($k=1; $k<count($att_keep[$i]); $k++){
					print_r($att_keep[$i][$k][0]);
					echo ": ";
					print_r($att_keep[$i][$k][1][$j]);
					echo "<br />";
				}
				echo "<br />";
			}
		} */
		
		return array($objs[2]->file_data($att_keep, $att_keep_file, false), array($sel_day, $session), $data[0]);
		// return array($att_keep, array($sel_day, $session), $data[0]);
	}
	function grpsAtt_data($sel_grp_type){ // Curr Home Grp & its Community Grps
		global $objs;

		$selAtt_data = array();
		for($i=0; $i<count($sel_grp_type); $i++){
			$path_name_2 = comp_control_filename($sel_grp_type[$i]); // Filename
			// print_r($sel_grp_type[$i]);
			// echo "<br />";
			$att_data_file_2 = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $path_name_2."_data.json"); // File path for Sel Grp
			$thisAtt_data = array($objs[2]->file_data("", $att_data_file_2, true), $sel_grp_type[$i]); // Open file
			$selAtt_data[] = $thisAtt_data;
		}

		return $selAtt_data;
	}
	
	function mems_activity_engine($sel_lvl, $att_data, $currState, $max_absent=1, $tbs_obj, $collection=array(array(), array(), array()), $n=array(-1, -1, 0, 1)){
		global $objs;
		
		if($n[0] < 0){
			for($i=0; $i<count($att_data[0]); $i++){
				if($att_data[0][$i][0] == $currState[1]){ // Sel Date
					// $currState[2][1]
					$n[0] = $i;
				}
			}
		}

		if($n[0] < count($att_data[0])){
			$date = $att_data[0][$n[0]];
			
			$month = date('Y', strtotime($date[0]))."-".date('m', strtotime($date[0]));
			if(!in_array($month, $collection[1])){ // This because multiple dates could belong in a single month. So avoid duplicates.
				$att_name = comp_control_filename($sel_lvl, $date[0], 1);
				$att_keep_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $att_name.".json");
				$att_keep = $objs[2]->file_data("", $att_keep_file, true);

				$collection[2][] = array($month, $att_keep);

				$collection[1][] = $month;
			}
			
			$month_i = 0;
			for($i=0; $i<count($collection[2]); $i++){
				if($collection[2][$i][0] == $month){
					$month_i = $i;
				}
			}
			if(count($collection[2][$month_i][1]) > 0){
				if($n[1] < 0){
					for($i=0; $i<count($collection[2][$month_i][1]); $i++){
						if($date[0] == $collection[2][$month_i][1][$i][0][0]){ // On Date
							$n[1] = $i; // Day index
						}
					}
				}
				$each_day = $collection[2][$month_i][1][$n[1]]; // This Day
				if(count($collection[0]) == 0 && count($each_day) > 1){ // First time & Sect mems Not empty
					for($i=0; $i<count($each_day[0][1]); $i++){
						if($each_day[0][1][$i][2][1] == $currState[2][1]){
							$n[2] = $i; // Sess index
						}
					}
					for($i=1; $i<count($each_day); $i++){
						$each_mem = $each_day[$i];
						// $collection[0][] = array($each_mem[0], 0); // [0] Mem id; [1] Tally rep
						$collection[0][] = array($each_mem[0], array()); // [0] Mem id; [1] Tally rep
					}
				}
				$track = $each_day[0][1][$n[2]][0][1];

				if($track == 1 && $each_day[0][1][$n[2]][1] == 1 && count($each_day) > 1){ // Tracking/Monitoring, & was Saved (Not Temporary). & Sect mems Not empty
					/* print_r($n[2]." ".count($each_day)." ".$track." ".$each_day[0][1][$n[2]][1]." ".$each_day[0][0]);
					echo "<br />";
					print_r($each_day[0][1][$n[2]]);
					echo "<br /><br />"; */
					for($i=1; $i<count($each_day); $i++){
						$mem_row = $each_day[$i];
						// print_r($mem_row);
						// echo "<br /><br />";

						// We just took this above so offset by $i-1
						$collection[0][$i-1][1][] = ($mem_row[1][$n[2]][0][0] == 1) ? 1 : 0;
					}
					$n[3] += 1; // Max Absent
				}
				
				$n[2] += 1; // Each Session
				if($n[3] > $max_absent){
					$n[0] = count($att_data[0]);
				}else{
					if($n[2] >= count($each_day[0][1])){
						$n[1] += 1; // Each Day
						$n[2] = 0;
						if($n[1] >= count($collection[2][$month_i][1])){ // On Day
							$n[0] += 1; // Open the next month file
							$n[1] = -1; // Each Day
						}
					}
				}
			}else{
				$n[0] +=1;
			}
			
			return mems_activity_engine($sel_lvl, $att_data, $currState, $max_absent, $tbs_obj, $collection, $n);
		}else{
			$month = date('Y', strtotime($currState[1]))."-".date('m', strtotime($currState[1]));
			$month_i = 0;
			$getAll_sess = array(0, 0, 0);
			for($i=0; $i<count($collection[2]); $i++){
				if($collection[2][$i][0] == $month){
					$month_i = $i;
					$getAll_sess[0] = 1;
				}
				
				if($getAll_sess[0] == 1){
					// All Sessions
					$each_mnth = $collection[2][$i][1];
					for($j=0; $j<count($each_mnth); $j++){
						$each_day = $each_mnth[$j];
						if($currState[1] == $each_day[0][0]){
							$getAll_sess[1] = 1;
						}
						for($k=0; $k<count($each_day[0][1]); $k++){
							if($each_day[0][1][$k][1] == 1 && $getAll_sess[1] == 1){ // Saved
								$getAll_sess[2] += 1; // Count all sessions
							}
						}
					}
				}
			}
			for($i=0; $i<count($collection[2][$month_i][1]); $i++){
				if($currState[1] == $collection[2][$month_i][1][$i][0][0]){ // On Date
					$n[1] = $i; // Day index
				}
			}
			
			$this_day = $collection[2][$month_i][1][$n[1]]; // This Day
			for($i=0; $i<count($this_day[0][1]); $i++){
				if($this_day[0][1][$i][2][1] == $currState[2][1]){
					$n[2] = $i; // Sess index
				}
			}
			
			for($i=0; $i<count($collection[0]); $i++){
				$new_status = 0; // Always Absent
				if($getAll_sess[2] < $max_absent){ // Not enough attendance
					$new_status = 1; // Very Active / Always Present
				}else{
					if(count($collection[0][$i][1]) < $max_absent){
						$new_status = 1; // Very Active / Always Present. Not enough att
					}else{
						if($collection[0][$i][1][0] == 1){ // First Day
							$new_status = 1; // Very Active / Always Present
						}elseif($j == 1 && $collection[0][$i][1][1] == 1){ // Previous Day
							$new_status = 2; // Less Present
						}else{ // Days before previous
							for($j=2; $j<$max_absent; $j++){
								if($collection[0][$i][1][$j] == 1){
									$new_status = 3; // Less Absent
								}
							}
						}
					}
				}
				/* if($getAll_sess < $max_absent){ // Not enough attendance
					$new_status = 1; // Very Active / Always Present
				}else{
					if($collection[0][$i][1] > 0){
						if($collection[0][$i][1] == $max_absent){
							$new_status = 1; // Very Active / Always Present
						}else{
							$inactive_1 = ($max_absent / 100) * 60;
							// $inactive_2 = ($max_absent / 100) * 40;
							
							$new_status = ($collection[0][$i][1] >= $inactive_1) ? 2 : 3; // 2 Less Present; 3 Less Absent
						}
					}
				} */
				
				// ON FILE
				for($j=1; $j<count($this_day); $j++){
					$each_mem = $this_day[$j];
					if($each_mem[0] == $collection[0][$i][0]){
						$collection[2][$month_i][1][$n[1]][$j][1][$n[2]][0][1] = $new_status;
					}
				}

				// IN DB
				$mem_rec_7 = $tbs_obj[7]->find_by_id($collection[0][$i][0], "m_id");
				$mem_rec_7->status = $new_status;
				$mem_rec_7->update("id");
				$mem_data = mem_data_toFile($collection[0][$i][0], $tbs_obj);
			}
			
			$att_name = comp_control_filename($sel_lvl, $currState[1], 1);
			// $att_name = comp_control_filename(array($sel_lvl), $currState[1], 1);
			$att_keep_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $att_name.".json");
			$att_keep = $objs[2]->file_data("", $att_keep_file, true);
			for($j=0; $j<count($att_keep); $j++){
				if($att_keep[$j][0][0] == $collection[2][$month_i][1][$n[1]][0][0]){
					$att_keep[$j] = $collection[2][$month_i][1][$n[1]];
				}
			}
			$att_keep = $objs[2]->file_data($att_keep, $att_keep_file, false);
		}
	}
	
	function att_remove($sel_lvl, $desc_data){
		global $objs;
		
		$lvl_name = comp_control_filename($sel_lvl);
		// $lvl_name = comp_control_filename(array($sel_lvl));
		$att_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $lvl_name."_data.json");
		$att_data = $objs[2]->file_data("", $att_data_file, true);
		
		$active_att = array();
		for($i=0; $i<count($desc_data); $i++){
			$day_data = $desc_data[$i][0];
			$type = $desc_data[$i][1];
			
			$att_name = comp_control_filename($sel_lvl, $day_data[0], 1);
			// $att_name = comp_control_filename(array($sel_lvl), $day_data[0], 1);
			$att_keep_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_2"), $att_name.".json");
			$att_keep = $objs[2]->file_data("", $att_keep_file, true); // Month data
			
			for($j=0; $j<count($att_keep); $j++){ // All Days
				$each_day = $att_keep[$j];
				// for($k=0; $k<count($att_keep[$j]); $k++){
					// $each_day = $att_keep[$j][$k];
					if($each_day[0][0] == $day_data[0]){ // On Day
						if($type == 1){ // By Session/Column
							for($l=0; $l<count($each_day[0][1]); $l++){ // All sessions
								$sess_num_1 = $each_day[0][1][$l][2][1];
								$val_exist = $objs[2]->val_exist_1($sess_num_1, $day_data[1]); // On Sess num.
								if(in_array(1, $each_day[0][1][$l][0][2]) && $val_exist[0] == 1){ // Att created for others.
									array_splice($day_data[1], $val_exist[1], 1); // Filter that out
								}
								if(in_array($sess_num_1, $day_data[1])){
									$active_att[] = ($each_day[0][1][$l][1] == 1) ? 1 : 0; // Att to be removed is an active/saved one
									for($m=1; $m<count($each_day); $m++){
										$each_mem = $att_keep[$j][$m];
										$att_keep[$j][$m][1] = clearOn_i(array(1), $each_mem[1], $day_data[1]);
									}
								}
							}
							$att_keep[$j][0][1] = clearOn_i(array(2, 1), $each_day[0][1], $day_data[1]);
							
							// Check whether columns are not empty after all
							if(count($att_keep[$j][0][1]) > 0){ // Save Day if not empty
								$att_keep = $objs[2]->file_data($att_keep, $att_keep_file, false);
							}else{ // Otherwise request to Remove Day
								$desc_data[$i][1] = 0;
								att_remove($sel_lvl, $desc_data);
							}
						}else{ // By Day/Date
							$att_chained = false;
							$desc_data[$i][0][1] = array();
							for($k=0; $k<count($each_day[0][1]); $k++){
								if(in_array(1, $each_day[0][1][$k][0][2])){
									$att_chained = true;
								}
								$desc_data[$i][0][1][] = $each_day[0][1][$k][2][1];
							}
							if($att_chained){
								$desc_data[$i][1] = 1;
								att_remove($sel_lvl, $desc_data);
							}else{
								for($k=0; $k<count($each_day[0][1]); $k++){ // All sessions
									$active_att[] = ($each_day[0][1][$k][1] == 1) ? 1 : 0; // Att to be removed is an active/saved one
								}

								// Clear from data file
								array_splice($att_keep, $j, 1); // Day
								$j = 0; // Restart after removing
								
								for($k=0; $k<count($att_data); $k++){
									if($att_data[$k][0] == $day_data[0]){ // Date
										array_splice($att_data, $k, 1); // Clear Date record from month
									}
								}
								if(count($att_data) == 1){
									$att_data[0][0] = 0;
								}
								$att_data = $objs[2]->file_data($att_data, $att_data_file, false);
							}
						}
					}
				// }
			}
								
			// Check whether days are not empty after all
			if(count($att_keep) > 0){ // Save if not empty
				$att_keep = $objs[2]->file_data($att_keep, $att_keep_file, false);
			}else{ // Clear file
				// print_r($att_keep);
				// echo "<br /><br />";
				$objs[2]->request_dir($att_keep_file);
				chmod($objs[2]->get_dir.DS.$att_name.".json", 0777);
				unlink($objs[2]->get_dir.DS.$att_name.".json");
			}
		}

		return $active_att;
	}
	function clearOn_i($i, $arr_1, $arr_2, $n=0){
		if($n < count($arr_1)){
			$lastItem = getLast_item($i, $arr_1[$n]);
			if(in_array($lastItem, $arr_2)){
				array_splice($arr_1, $n, 1);

				$n = 0;
			}else{
				$n += 1;
			}

			return clearOn_i($i, $arr_1, $arr_2, $n);
		}else{
			return $arr_1;
		}
	}
	function getLast_item($i, $arr, $n=0){
		if($n < count($i)){
			$new_arr = $arr[$i[$n]];
			return getLast_item($i, $new_arr, $n+=1);
		}else{
			return $arr;
		}
	}
	
	
	
	## SMS
	function send_sms($sel_lvl, $curr_obj){
		global $objs;
		
		$lvl_name = comp_control_filename($sel_lvl);
		$sms_control_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_3"), $lvl_name."_data.json");
		$sms_control = $objs[2]->file_data("", $sms_control_file, true);
		
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		$get_data = get_lvl_grp($sel_lvl[0][0], $mem_data, 0, $curr_obj[0], $objs[1]->org_id[0]);
		$this_grp = $get_data[1];
		
		$sender = ($this_grp[0][1][0][0] == "") ? "Nkabom Ye" : $this_grp[0][1][0][0]; // By Soft/Grp
		
		for($i=1; $i<count($sms_control); $i++){
			$sms_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_3"), comp_control_filename($sel_lvl, $sms_control[$i][0], 1).".json");
			$sms_data = $objs[2]->file_data("", $sms_data_file, true);
			
			$sms_data[0][2][] = $objs[1]->u_id; // Capture logged in u. Saves at index 1
			# $sms_data[0][2][0] 'Sent By': 0 Org, 1 Lvl, 2 Grp, 3 U. Replace $sender with sel option
			
		// print_r(get_mem_id($objs[1]->u_id, $objs[1]->org_id[0], $curr_obj[0], 0));
			if($sms_data[0][2][0] == 0){ // Organization
				$sender = get_org_letterHeading()[0];
			}
			if($sms_data[0][2][0] == 1){ // Level
				$sender = explode(':', get_org_letterHeading()[2])[0];
			}
			if($sms_data[0][2][0] == 3){ // User
				$sender = $mem_data[get_mem_id($objs[1]->u_id, $objs[1]->org_id[0], $curr_obj[0], 0)[1]][0]["name"][0];
			}

			
			if(strlen($sender) >= 11){
				$sender = substr($sender, 0, 10);
			}
		
			for($j=0; $j<count($sms_data); $j++){
				if($sms_data[$j][1] == 1){
					$get_contacts = array();
					for($k=0; $k<count($sms_data[$j][0][1]); $k++){
						$mem_conts = $curr_obj[0][3]->findMultiple_by_id($sms_data[$j][0][1][$k], "m_id");
						while($rec = $curr_obj[1]->get_selectedResults($mem_conts)){
							if($rec['active'] == 1 && $rec['contact'] != ""){
								$get_contacts[] = $rec['contact'];
							}
						}
					}
					if(count($get_contacts) >= 1){
						$curl = curl_init();
						curl_setopt_array($curl, [
							CURLOPT_URL => 'https://sms.arkesel.com/api/v2/sms/send',
							CURLOPT_HTTPHEADER => ['api-key: OkFLYmVtaUI4MmVJM09kejI='],
							CURLOPT_RETURNTRANSFER => true,
							CURLOPT_ENCODING => '',
							CURLOPT_MAXREDIRS => 10,
							CURLOPT_TIMEOUT => 0,
							CURLOPT_FOLLOWLOCATION => true,
							CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
							CURLOPT_CUSTOMREQUEST => 'POST',
							CURLOPT_POSTFIELDS => http_build_query([
								'sender' => $sender,
								'message' => strip_tags($sms_data[$j][0][0]),
								'recipients' => $get_contacts,
								//'callback_url' => 'https://google.com'
								'callback_url' => ''
							]),
						]);
						$response = curl_exec($curl);
						curl_close($curl);
						
						if(!$response){
						}else{
							$response = json_decode($response, true);
							if($response["status"] == "success"){
								$sms_data[$j][1] = 0;
							}else{
								if(isset($response["data"])){
									for($i=0; $i<count($response["data"]); $i++){
										// $id = $response["data"][$i]["id"];
										// $recipient = $response["data"][$i]["recipient"];
									}
								}
							}
						}
					}
				}/* else{
					continue;
				} */
			}
			$sms_data = $objs[2]->file_data($sms_data, $sms_data_file, false);
		}
	}



	// GROUPS
	function getAll_foreignGrps($lvl_set, $lvl_set_i, $sel_lvl, $mem_data, $tbs_obj, $collections=array(array(), array()), $n=array(array(), 0)){
		global $objs;
		
		if($n[1] == 0){
			$n[0] = $sel_lvl; // It is the Home Grp. It'll change to foriegn after 0.
		}
		
		$lvl_fromSet_1 = get_lvlSet_tree($n[0], $objs[1]->org_id[0]);
		$grp_i_1 = get_lvl_i($n[0][2], $lvl_fromSet_1[0][0], 1);
		$grp_data_1 = $lvl_fromSet_1[0][0][$grp_i_1];

		$lvl_fromSet_2 = get_lvlSet_tree($sel_lvl, $objs[1]->org_id[0]);
		$grp_set_2 = $lvl_fromSet_2[0][0];
		
		for($i=0; $i<count($grp_set_2); $i++){
			if($n[1] == 0){ // Same lvl, sibling/parallel grps
				if($grp_set_2[$i][1] != $n[0][2]){ // Must not be same grp on same lvl
					$grp_nums = array();
					for($j=1; $j<count($grp_set_2[$i][0]); $j++){ // Skip 0 'Main Grp'
						$grp_data = $grp_set_2[$i][0][$j][0]; // [1] is grp 'local' num
						$grp_descripion = $grp_data[0];
						$grp_info_2 = $grp_descripion[0];
						$grp_ownership = $grp_info_2[0];
						
						if($grp_ownership[0] == 1){ // 1 is open/mixed grp. Foreigners are accepted
							$grp_nums[] = $grp_set_2[$i][0][$j][1];
						}
						if($j == count($grp_set_2[$i][0])-1){ // Take it only at the last item
							// $already_taken = $grp_info_2[1];
							$mem_rec_0 = $tbs_obj[0]->find_by_id($grp_info_2[2][1], "id");
							$collections[0][] = array(array(get_org_letterHeading($grp_info_2[1]), $grp_info_2[1]), array($objs[2]->dateTo_string($grp_info_2[2][0]), $mem_data[$mem_rec_0->f_id]), $grp_nums);
						}
						
						if($grp_ownership[0] == 1){ // 1 is open/mixed grp. Foreigners/Guests Grps are accepted
							$yes = false;

							// Make sure to not get ones we've already subsribed to
							for($k=0; $k<count($grp_descripion[1][0]); $k++){ // Accepted Communities
								if($objs[2]->arr_equal($grp_descripion[1][0][$k][0], $n[0])){ // Already Subscribed on Path
									$yes = true;

									for($l=1; $l<count($grp_data_1[0]); $l++){
										$grp_info_1 = $grp_data_1[0][$l][0][0][0];

										// if($grp_info_1[0][0] == 2 && $grp_info_1[0][1] == $grp_set_2[$i][0][$j][1]){ // Has been Subscribed to
										if($grp_info_1[0][0] == 2 && $grp_info_1[0][1] == $grp_set_2[$i][0][$j][1] && $grp_info_1[0][2] == 1){ // Has been Subscribed to
											if($grp_descripion[1][0][$k][1] == 1){ // The Grp has been changed, update your end
												$new_data = array($n[0], $grp_set_2[$i][0][$j][1]);
												$lvl_fromSet_2[0] = grp_funcs($new_data, $sel_lvl, $tbs_obj, [1, 2]); // Apply new Change on Migrant Grp
												$lvl_fromSet_2[0][0][$i][0][$j][0][0][1][0][$k][1] = 0;
												$lvl_fromSet_2[0][0] = $objs[2]->file_data($lvl_fromSet_2[0][0], $lvl_fromSet_2[0][1], false);
												$grp_set_2 = $lvl_fromSet_2[0][0];
											}
										}
									}
								}
							}

							if(!$yes){ // Not Subscribed to
								$get_grp_data = grp_funcs($grp_set_2[$i][0][$j], array(), $tbs_obj, [0, 0]); // Filter by Controls
								if(count($get_grp_data) > 0){
									$collections[1][] = $get_grp_data;
								}
							}
						}
					}
				}
				$n[1] = 1;
			}else{
				// $already_taken = array();
				$grp_nums = array();
				for($j=1; $j<count($grp_set_2[$i][0]); $j++){ // Skip 0 'Main Grp'
					$grp_data = $grp_set_2[$i][0][$j][0]; // [1] is grp 'local' num
					$grp_descripion = $grp_data[0];
					$grp_info_2 = $grp_descripion[0];
					$grp_ownership = $grp_info_2[0];
					
					if($grp_ownership[0] == 1){ // 1 is open/mixed grp. Foreigners are accepted
						$grp_nums[] = $grp_set_2[$i][0][$j][1];
					}
					if($j == count($grp_set_2[$i][0])-1){ // Take it only at the last item
						$mem_rec_0 = $tbs_obj[0]->find_by_id($grp_info_2[2][1], "id");
						$collections[0][] = array(array(get_org_letterHeading($grp_info_2[1]), $grp_info_2[1]), array($objs[2]->dateTo_string($grp_info_2[2][0]), $mem_data[$mem_rec_0->f_id]), $grp_nums);
					}
					
					if($grp_ownership[0] == 1){ // 1 is open/mixed grp. Foreigners are accepted
						$yes = false;

						// Make sure to not get ones we've already subsribed to
						for($k=0; $k<count($grp_descripion[1][0]); $k++){ // Accepted Communities
							if($objs[2]->arr_equal($grp_descripion[1][0][$k][0], $n[0])){ // Already Subscribed on Path
								$yes = true;

								for($l=1; $l<count($grp_data_1[0]); $l++){
									$grp_info_1 = $grp_data_1[0][$l][0][0][0];

									if($grp_info_1[0][0] == 2 && $grp_info_1[0][1] == $grp_set_2[$i][0][$j][1] && $grp_info_1[0][2] == 1){ // Has been Subscribed to
										if($grp_descripion[1][0][$k][1] == 1){ // The Grp has been changed, update your end
											$new_data = array($n[0], $grp_set_2[$i][0][$j][1]);
											$lvl_fromSet_2[0] = grp_funcs($new_data, $sel_lvl, $tbs_obj, [1, 2]); // Apply new Change on Migrant Grp
											$lvl_fromSet_2[0][0][$i][0][$j][0][0][1][0][$k][1] = 0;
											$lvl_fromSet_2[0][0] = $objs[2]->file_data($lvl_fromSet_2[0][0], $lvl_fromSet_2[0][1], false);
											$grp_set_2 = $lvl_fromSet_2[0][0];
										}
									}
								}
							}
						}

						if(!$yes){ // Not Subscribed to
							$get_grp_data = grp_funcs($grp_set_2[$i][0][$j], array(), $tbs_obj, [0, 0]); // Filter by Controls
							if(count($get_grp_data) > 0){
								$collections[1][] = $get_grp_data;
							}
						}
					}
				}
			}
		}
		
		// We skip 0
		if($lvl_set_i > 1){ // When reached 2 decrement to 1 below.
			// print_r($lvl_set);
			// echo "<br /><br />";
			$lvl_set_i -= 1;
			
			$sel_lvl[1] = $lvl_set[$lvl_set_i][2];
			
			return getAll_foreignGrps($lvl_set, $lvl_set_i, $sel_lvl, $mem_data, $tbs_obj, $collections, $n);
		}else{
			return $collections;
		}
	}

	function grp_funcs($new_data, $sel_lvl, $tbs_obj, $mode){
		global $objs;

		if($mode[1] == 0){ // Filter by Controls
			if($new_data[0][1]["controls"][0] == 1){
				$filt_grps = array();
				for($i=0; $i<count($new_data[0][1]["grp_arr"]); $i++){
					if($new_data[0][1]["grp_arr"][$i][2] == 1){
						$filt_grps[] = $new_data[0][1]["grp_arr"][$i];
					}
				}
				$new_data[0][1]["grp_arr"] = $filt_grps;
			}else{
				$new_data = array();
			}
			return $new_data;
		}
		if($mode[1] == 1){ // Process Request
			$get_data = get_lvlSet_tree($new_data[0], $objs[1]->org_id[0]);
			$file_path = $get_data[0][1];
			for($i=1; $i<count($get_data[0][0][0][0]); $i++){
				if($get_data[0][0][0][0][$i][1] == $new_data[1]){ // On Grp num
					$taken = false;
					for($j=0; $j<count($get_data[0][0][0][0][$i][0][0][1][1]); $j++){
						// print_r($sel_lvl);
						// echo "<br /><br />";
						if($objs[2]->arr_equal($get_data[0][0][0][0][$i][0][0][1][1][$j], $sel_lvl)){
							$taken = true;
						}
					}
					
					if(!$taken){
						$get_data[0][0][0][0][$i][0][0][1][1][] = $sel_lvl;
					}
				}
			}
			$objs[2]->file_data($get_data[0][0], $file_path, false);
		}
		
		if($mode[1] == 2){ // Accept Request
			$m_h_path = $new_data[0]; // Migrant/Guest Home Path;
			$o_grp_n = $new_data[1]; // Origin/Host Grp Number
			
			$grp_set_1 = get_lvlSet_tree($sel_lvl, $objs[1]->org_id[0]);
			$grp_set_1_i = get_lvl_i($sel_lvl[2], $grp_set_1[0][0], 1); // Home Grp Data
			// $grp_i_1 = get_lvl_i($o_grp_n, $grp_set_1[0][0][$grp_set_1_i][0], 1); // Sub Grp Data
			$grp_i_1 = 0; // Sub Grp Data
			for($i=1; $i<count($grp_set_1[0][0][$grp_set_1_i][0]); $i++){
				if($grp_set_1[0][0][$grp_set_1_i][0][$i][1] == $o_grp_n){
					$grp_i_1 = $i;
				}
			}

			$req_i = 0;
			for($i=0; $i<count($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][1]); $i++){
				if($objs[2]->arr_equal($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][1][$i], $m_h_path)){ // On Home path
					$this_grp = array($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][1][$i], 0); // [1] 0'grp has Not been updated' / 1'grp has been updated'
					$grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][0][] = $this_grp;
					$req_i = $i;
				}
			}
			array_splice($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][1], $req_i, 1); // Clear from Requests
			$grp_set_1[0][0] = $objs[2]->file_data($grp_set_1[0][0], $grp_set_1[0][1], false);
			
			
			$this_data = get_lvl_grp_1($m_h_path, $objs[1]->org_id[0]);
			$grp_set_2 = $this_data[1];
			$grp_i_2 = get_lvl_i($m_h_path[2], $grp_set_2[0], 1);
			
			$lab_found = false;
			for($i=1; $i<count($grp_set_2[0][$grp_i_2][0]); $i++){
				if($grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][0] == 2 && $grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][1] == $grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][1]){ // It's a Foreign Grp
					$grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][2] = 1;
					$lab_found = true;
				}
			}
			if(!$lab_found || $mode[0] == 1){
				$grp_copy = $grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1];
				$grp_copy[0][0][0][0] = array(2, $grp_copy[1], 1);
				// $grp_copy[0][0][0][0][0] = 2;
				// $grp_copy[0][0][0][0][1] = $grp_copy[1];
				// $grp_copy[0][0][0][0][2] = 1;
				$grp_copy[0][0][1] = array(array(), array()); // Clear Grp Requests & Accepteds
				for($i=0; $i<count($grp_copy[0][1]["grp_arr"]); $i++){
					$grp_copy[0][1]["grp_arr"][$i][1] = array();
				}
			}
			
			if($lab_found && $mode[0] == 1){ // Apply Change. Host Label replaces Guests, so restore guest members
				for($i=1; $i<count($grp_set_2[0][$grp_i_2][0]); $i++){
					if($grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][0] == 2 && $grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][1] == $grp_copy[1]){ // It's a Foreign Grp
						for($j=0; $j<count($grp_copy[0][1]["grp_arr"]); $j++){
							if($j < count($grp_set_2[0][$grp_i_2][0][$i][0][1]["grp_arr"])){
								$grp_copy[0][1]["grp_arr"][$j][1] = $grp_set_2[0][$grp_i_2][0][$i][0][1]["grp_arr"][$j][1];
							}
						}
						
						$grp_set_2[0][$grp_i_2][0][$i] = $grp_copy;
					}
				}

			}else{ // Add Grp
				if(!$lab_found){
					$lvl_set = $this_data[2];
					$lvl_set_i = get_lvl_i($m_h_path[1], $lvl_set[0]);
					$lvl_set[0][$lvl_set_i][4] += 1; // Update Grp Count in the lvl
				
					$grp_copy[1] = $lvl_set[0][$lvl_set_i][4];
					$grp_set_2[0][$grp_i_2][0][] = $grp_copy;
					
					$lvl_set = $objs[2]->file_data($lvl_set[0], $lvl_set[1], false);
				}
			}
			$grp_set_2[0] = $objs[2]->file_data($grp_set_2[0], $grp_set_2[1], false);

			return $grp_set_1[0];
		}
		
		if($mode[1] == 3){ // Remove Migrant Grp
			$m_h_path = $new_data[0]; // Migrant/Guest Home Path; [0] Home Name
			$o_grp_n = $new_data[1]; // Origin/Host Grp Number
			
			$grp_set_1 = get_lvlSet_tree($sel_lvl, $objs[1]->org_id[0]);
			$grp_set_1_i = get_lvl_i($sel_lvl[2], $grp_set_1[0][0], 1); // Home Grp Data
			$grp_i_1 = 0; // Sub Grp Data
			for($i=1; $i<count($grp_set_1[0][0][$grp_set_1_i][0]); $i++){
				if($grp_set_1[0][0][$grp_set_1_i][0][$i][1] == $o_grp_n){
					$grp_i_1 = $i;
				}
			}

			$req_i = 0;
			for($i=0; $i<count($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][0]); $i++){
				if($objs[2]->arr_equal($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][0][$i][0], $m_h_path)){ // On Home path
					$req_i = $i;
				}
			}
			array_splice($grp_set_1[0][0][$grp_set_1_i][0][$grp_i_1][0][0][1][0], $req_i, 1);
			
			
			$this_data = get_lvl_grp_1($m_h_path, $objs[1]->org_id[0]);
			$grp_set_2 = $this_data[1];
			$grp_i_2 = get_lvl_i($m_h_path[2], $grp_set_2[0], 1);
			for($i=1; $i<count($grp_set_2[0][$grp_i_2][0]); $i++){
				if($grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][0] == 2 && $grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][1] == $grp_set_1[0][0][$grp_set_1_i][1]){ // It's a Foreign Grp
					// $req_i = $i;
					$grp_set_2[0][$grp_i_2][0][$i][0][0][0][0][2] = 0;
				}
			}
			// array_splice($grp_set_2[0][$grp_i_2][0], $req_i, 1);
			$grp_set_2[0] = $objs[2]->file_data($grp_set_2[0], $grp_set_2[1], false);

			$grp_set_1[0][0] = $objs[2]->file_data($grp_set_1[0][0], $grp_set_1[0][1], false);
			// print_r($grp_set_1[0][0][$grp_set_1_i][1]);
			// echo "<br /><br />";

			return $grp_set_1[0];
		}
		
		if($mode[1] == 4){ // Migrant/Guest Extra Data
			$grp_set_1 = get_lvlSet_tree($sel_lvl, $objs[1]->org_id[0]);
			$grp_set_i_1 = get_lvl_i($sel_lvl[2], $grp_set_1[0][0], 1); // Home Grp Data
			
			$grp_extra_details = array();
			$already_taken = array();
			for($i=1; $i<count($grp_set_1[0][0][$grp_set_i_1][0]); $i++){
				$grp_info_2 = $grp_set_1[0][0][$grp_set_i_1][0][$i][0][0][0];
				
				if($grp_info_2[0][0] == 1){
					$community_wrapper = $grp_set_1[0][0][$grp_set_i_1][0][$i][0][0][1];
					for($j=0; $j<count($community_wrapper[0]); $j++){ // Accepted Communities
						$migrant_path = $community_wrapper[0][$j][0]; // [1] Grp Update state
						
						$mem_rec_0 = $tbs_obj[0]->find_by_id($grp_info_2[2][1], "id");
						$m_p_name = array(array(get_org_letterHeading($migrant_path), $migrant_path), array($objs[2]->dateTo_string($grp_info_2[2][0]), $new_data[$mem_rec_0->f_id]), array()); // $new_data is $mem_data

						/* $info_1 = array(0, array());
						// $grp_detail = array($migrant_path, array($info_1));
						$grp_detail = array($m_p_name, array($info_1)); */
						
						$grp_set_2 = get_lvlSet_tree($migrant_path, $objs[1]->org_id[0]);
						$grp_set_i_2 = get_lvl_i($migrant_path[2], $grp_set_2[0][0], 1); // Home Grp Data
						for($k=1; $k<count($grp_set_2[0][0][$grp_set_i_2][0]); $k++){
							// if($grp_set_2[0][0][$grp_set_i_2][0][$k][0][0][0][0][0] == 2 && $grp_set_2[0][0][$grp_set_i_2][0][$k][0][0][0][0][1] == $grp_set_1[0][0][$grp_set_i_1][0][$i][1]){ // On Grp Num
							if($grp_set_2[0][0][$grp_set_i_2][0][$k][0][0][0][0][0] == 2 && $grp_set_2[0][0][$grp_set_i_2][0][$k][0][0][0][0][1] == $grp_set_1[0][0][$grp_set_i_1][0][$i][1] && $grp_set_2[0][0][$grp_set_i_2][0][$k][0][0][0][0][2] == 1){ // On Grp Num
								$info_1 = array(0, array());
								$grp_detail = array($m_p_name, array($info_1));
								
								for($l=0; $l<count($grp_set_2[0][0][$grp_set_i_2][0][$k][0][1]["grp_arr"]); $l++){
									$this_grp = $grp_set_2[0][0][$grp_set_i_2][0][$k][0][1]["grp_arr"][$l];
									$grp_detail[1][0][0] += count($this_grp[1]); // Number of members
									$grp_detail[1][0][1][] = array($this_grp[3], count($this_grp[1]));
								}
								
								if(!$objs[2]->arrSet_equal($migrant_path, $already_taken)){
									$already_taken[] = $migrant_path;
									$grp_extra_details[] = $grp_detail;
								}
							}
						}
						
						/* if(!$objs[2]->arrSet_equal($migrant_path, $already_taken)){
							$already_taken[] = $migrant_path;
							$grp_extra_details[] = $grp_detail;
						} */
					}

					for($j=0; $j<count($community_wrapper[1]); $j++){ // Community Requests
						$migrant_path = $community_wrapper[1][$j];
						
						$mem_rec_0 = $tbs_obj[0]->find_by_id($grp_info_2[2][1], "id");
						$m_p_name = array(array(get_org_letterHeading($migrant_path), $migrant_path), array($objs[2]->dateTo_string($grp_info_2[2][0]), $new_data[$mem_rec_0->f_id])); // $new_data is $mem_data

						$info_1 = array(0, array());
						$grp_detail = array($m_p_name, array($info_1));

						if(!$objs[2]->arrSet_equal($migrant_path, $already_taken)){
							$already_taken[] = $migrant_path;
							$grp_extra_details[] = $grp_detail;
						}
					}
				}
			}
			
			return $grp_extra_details;
		}
	}
	
	function filter_comm_labels($grp_data, $mem_data, $tbs_obj){
		global $objs;

		$collections = array($grp_data[0][0]);
		$get_data = array(array(), array());
		for($i=1; $i<count($grp_data[0]); $i++){ // Filter to get grps that are On
			$get_grp_data = grp_funcs($grp_data[0][$i], array(), $tbs_obj, [0, 0]); // Filter by Controls
			if(count($get_grp_data) > 0){
				if($get_grp_data[0][0][0][0][0] == 1){ // On Grp Type. 1 'mixed'
					for($j=0; $j<count($get_grp_data[0][0][1][0]); $j++){ // Community. [1] Comm. Request
						$each_community = $get_grp_data[0][0][1][0][$j]; // [0]Comm. Name & Path [1] If 1, grp has been changed, update your end
						$m_p_name = array(get_org_letterHeading($each_community[0]), $each_community[0]);
						$get_grp = array($m_p_name, array());
						$m_h_path = $each_community[0]; // Migrant Home Path; [1] Update state
						$this_data = get_lvl_grp_1($m_h_path, $objs[1]->org_id[0]);
						$grp_set = $this_data[1];
						$grp_i = get_lvl_i($m_h_path[2], $grp_set[0], 1);
						
						// print_r($m_h_path);
						// echo "<br />";
						for($k=1; $k<count($grp_set[0][$grp_i][0]); $k++){
							if($grp_set[0][$grp_i][0][$k][0][0][0][0][0] == 2 && $grp_set[0][$grp_i][0][$k][0][0][0][0][1] == $get_grp_data[1] && $grp_set[0][$grp_i][0][$k][0][0][0][0][2] == 1){ // It's a Foreign Grp
								$get_grp[1] = $grp_set[0][$grp_i][0][$k];
								
								$taken = array();
								for($l=0; $l<count($grp_set[0][$grp_i][0][$k][0][1]["grp_arr"]); $l++){
									for($m=0; $m<count($grp_set[0][$grp_i][0][$k][0][1]["grp_arr"][$l][1]); $m++){
										$id = $grp_set[0][$grp_i][0][$k][0][1]["grp_arr"][$l][1][$m];
										$mem_rec_0 = $tbs_obj[0]->find_by_id($id, "id");
										if(!in_array($id, $taken)){
											$get_data[0][] = $mem_data[$mem_rec_0->f_id];
											$taken[] = $id;
										}
									}
								}
							}
						}
						$get_data[1][] = $get_grp;
					}
				}
				
				$collections[] = $get_grp_data;
			}
		}

		return  array($collections, $get_data);
	}
	


	## FEED POSTS
	function traverse_i($lvls_data, $controls, $collection=array(), $n=array(1, 0)){
		if($n[0] == 1){
			if($controls[0] == 0){ // Reverse is the climb
				if($controls[1]-1 >= 1){ // Index 0 not used
					if($n[1] != $controls[2]){
						$controls[1] -= 1;
						$n[1] += 1;
					}else{ // Traverse num attained
						$n[0] = 0; // Stop execution
					}
				}else{
					$n[0] = 0; // Stop execution
				}
			}
			if($controls[0] == 1){  // Forward is the Descend
				if($controls[1]+1 < count($lvls_data)){
					if($n[1] != $controls[2]){
						$controls[1] += 1;
						$n[1] += 1;
					}else{
						$n[0] = 0; // Stop execution
					}
				}else{
					$n[0] = 0; // Stop execution
				}
			}

			if($controls[1] >= 1 && $n[0] == 1){
				$collection[] = $controls[1];
			}

			return traverse_i($lvls_data, $controls, $collection, $n);
		}else{
			return $collection;
		}
	}
	function filter_grps($lvl_set, $i_set, $currGrp_parHolder, $post_sel_lvl, $controls, $collection=array(), $n=0){
		if($n < count($i_set)){
			$lvl_i = $i_set[$n];
			// print_r($sel_lvl_sides[0]);
			$traversed_sel_lvl = $post_sel_lvl;
			$traversed_grp_set = get_sel_lvl(array($traversed_sel_lvl[0], $lvl_set[$lvl_i][2], 0), $lvl_set[$lvl_i])[0];
			
			if($controls[0] == 0){ // Above
				for($i=0; $i<count($traversed_grp_set); $i++){
					for($j=0; $j<count($currGrp_parHolder); $j++){
						// if($by_relation == 1){
						if($controls[1] == 1){ // Related
							if(in_array($traversed_grp_set[$i][1], $currGrp_parHolder[$j][0])){
								$collection[] = array($traversed_grp_set[$i][0][0][1][2][0], $traversed_grp_set[$i][1]);
							}
						}else{ // All
							$collection[] = array($traversed_grp_set[$i][0][0][1][2][0], $traversed_grp_set[$i][1]);
						}
					}
				}
			}else{ // Below
				for($i=0; $i<count($currGrp_parHolder); $i++){
					for($j=0; $j<count($traversed_grp_set); $j++){
						if($controls[1] == 1){ // Related
							if(in_array($currGrp_parHolder[$i][1], $traversed_grp_set[$j][0][0][1][2][0])){
								$collection[] = array($traversed_grp_set[$j][0][0][1][2][0], $traversed_grp_set[$j][1]);
							}
						}else{ // All
							$collection[] = array($traversed_grp_set[$j][0][0][1][2][0], $traversed_grp_set[$j][1]);
						}
					}
				}
			}
			$currGrp_parHolder = $collection;
			
			$n += 1;
			// return filter_grps($lvl_set, $i_set, $currGrp_parHolder, $sel_lvl_sides, $by_relation, $collection=array(), $n);
			return filter_grps($lvl_set, $i_set, $currGrp_parHolder, $post_sel_lvl, $controls, $collection=array(), $n);
		}else{
			return $currGrp_parHolder;
		}
	}
?>