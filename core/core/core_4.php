<?php
	require_once("../core_1.php");
?>
<?php
	
	$action = @$_REQUEST['action'];
	$mode = @$_REQUEST['mode'];
	
	// $action = [];
	// $mode = "mems"; //
	// $mode = "mems-1"; //
	
	$data = array();
	
	if(isset($mode)){
		if($mode == "mems-1"){
			processor_1($action);
			$mode = "mems-1";
		}
		if($mode == "mems"){
			processor_2($action);
			// $mode = "mems";
		}
	}
	
	function processor_1($action){
		global $objs;
		
		global $data;
		
		
		$currDB_obj = $objs[0][$objs[1]->org_id[1]];
		$tbs_obj = db_obj_tbls($currDB_obj);
		
		// ->->->->->->->->	DEBUG
		// $objs[2]->request_dir(array(3, "data_2", "")); // Debug Dir
		// file_put_contents($objs[2]->get_dir.DS."debug.json", $action); // Save Debug
		// $action = file_get_contents($objs[2]->get_dir.DS."debug.json"); // Get Debug
		// ->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->

		$action = json_decode($action, true);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		
		// New Members: All existing names that are like the provided name.
		$get_mems_data = array();
		$all_mems = $tbs_obj[1]->find_all();
		while($rec = $currDB_obj->get_selectedResults($all_mems)){
			$mem_rec = $tbs_obj[0]->find_by_id($rec['m_id'], "id");
			
			if(!empty($new_data[0]) && $rec['f_name'] == $new_data[0]){
				$get_mems_data[] = array($mem_rec->id, $mem_rec->f_id);
			}
			if(!empty($new_data[1]) && $rec['o_name'] == $new_data[1]){
				$get_mems_data[] = array($mem_rec->id, $mem_rec->f_id);
			}
			
			if($mem_rec->gender == $new_data[3] && $mem_rec->dob == $new_data[4] && $mem_rec->nationality == $new_data[5]){
				$get_mems_data[] = array($mem_rec->id, $mem_rec->f_id);
			}
		}
		
		if(!empty($new_data[2])){
			// $sql = "SELECT * FROM data_2 WHERE l_name like '%".$new_data[2]."%'";
			$sql = "SELECT * FROM data_2 WHERE l_name like '%".$new_data[2]."%'";
			$query = $currDB_obj->all_Queries($sql);
			while($rec = $currDB_obj->get_selectedResults($query)){
				$mem_rec = $tbs_obj[0]->find_by_id($rec['m_id'], "id");
				if(!in_array(array($mem_rec->id, $mem_rec->f_id), $get_mems_data)){
					$get_mems_data[] = array($mem_rec->id, $mem_rec->f_id);
				}
			}
		}
		
		$get_mem_data = array();
		// print_r($mem_data[2]);
		for($i=0; $i<count($get_mems_data); $i++){
			// print_r($get_mems_data[$i]);
			if($get_mems_data[$i][1] == $mem_data[$get_mems_data[$i][1]][1] && $get_mems_data[$i][0] == $mem_data[$get_mems_data[$i][1]][0]["id"]){
				$get_mem_data[] = $mem_data[$get_mems_data[$i][1]];
			}
		}
			// print_r($get_mem_data);
		
		$data = $get_mem_data;
	}
	// IngramSpark, Draft2Digital, PublishDrive
	
	function processor_2($action){
		global $objs;
		
		global $data;
		// global $mode;
		
		$currDB_obj = $objs[0][$objs[1]->org_id[1]];
		$tbs_obj = db_obj_tbls($currDB_obj);
		
		// ->->->->->->->->	DEBUG
		// $objs[2]->request_dir(array(3, "data_2", "")); // Debug Dir
		// file_put_contents($objs[2]->get_dir.DS."debug.json", $action); // Save Debug
		// $action = file_get_contents($objs[2]->get_dir.DS."debug.json"); // Get Debug
		// ->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->

		$action = json_decode($action, true);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		$sel_lvl = $objs[1]->org_id[2];
		
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);
		
				// print_r($action);
		// Contact & Email: Adding & Activating.
		if($action[1][1] == 1){
			$act_type = $new_data[0][1]; // Action Type 1: Add, 0: Clear/Remove, 2: Make Active
			$mem_id = $new_data[0][0][1]; // [0]: Mem id; [1]: Record id
			$data_type = $new_data[0][0][0][1]; // 1: Contact, 0: Email
			$obj_key = ($data_type == 1) ? array(3, "contact") : array(4, "email");
			if($act_type == 1){ // Add
				$save = 1;
				$getMem_data = $tbs_obj[$obj_key[0]]->findMultiple_by_id($mem_id[0], "m_id");
				while($rec = $objs[0][0]->get_selectedResults($getMem_data)){
					if($rec[$obj_key[1]] == $new_data[0][0][0][0]){
						$save = 0;
					}
				}

				if($save == 1){
					$tbs_obj[$obj_key[0]]->m_id = $mem_id[0];
					$tbs_obj[$obj_key[0]]->{$obj_key[1]} = $new_data[0][0][0][0];
					$tbs_obj[$obj_key[0]]->active = 0;
					
					$tbs_obj[$obj_key[0]]->create();
				}
			}elseif($act_type == 2){ // Make Active
				$tbs_obj[$obj_key[0]]->update_multiple(array("m_id", $mem_id[0]), array("active", 0));
				$obj_rec = $tbs_obj[$obj_key[0]]->find_by_id($mem_id[1], "id");
				$obj_rec->active = 1;
				$obj_rec->update("id");
			}else{ // Clear/Remove
				$save = 1;
				if(u_status($mem_id[0])[1] == 1){ // Must not be a u info
					$u_data = get_uData($mem_id[0])[0];
					$obj_rec = $tbs_obj[$obj_key[0]]->find_by_id($mem_id[1], "id");
					if($obj_rec->{$obj_key[1]} == $u_data[0][1]){
						$save = 0;
					}
				}
				if($save == 1){
					$tbs_obj[$obj_key[0]]->delete($mem_id[1], "id"); // From org
				}
			}
			
			$mem_data = mem_data_toFile($mem_id[0], $tbs_obj);
		}
		$curr_state = display_mem_state($new_data[1][0][1], $new_data[1][0][0]);

		
		// Group
		$this_data = get_lvl_grp_1($sel_lvl, $objs[1]->org_id[0]);
		$grp_set = $this_data[1];
		$grp_i = get_lvl_i($sel_lvl[2], $grp_set[0], 1);

		$lvl_set = $this_data[2];
		$lvl_set_i = get_lvl_i($sel_lvl[1], $lvl_set[0]);

		$foreignGrps = getAll_foreignGrps($lvl_set[0], $lvl_set_i, $sel_lvl, $mem_data, $tbs_obj); // Only focus on grps on same lvl & lvls above 'NEVER GO TO LVLS BELOW'
		
		if($action[1][1] == 3){
			if($action[1][0] == 0){ // Add/Drop mems
				$grp_path = $new_data[0][0];
				$sel_mems = $new_data[0][1];
				// echo "<br />";
				// $this_path = (!$objs[2]->arr_equal($grp_path[1], $objs[1]->org_id[2])) ? $objs[1]->org_id[2] : $grp_path[1];
				for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){
					if($grp_set[0][$grp_i][0][$i][1] == $grp_path[2][1]){ // On Label
						for($j=0; $j<count($grp_set[0][$grp_i][0][$i][0][1]["grp_arr"]); $j++){
							$each_grp = $grp_set[0][$grp_i][0][$i][0][1]["grp_arr"][$j];
							if($each_grp[3] == $grp_path[3][1]){ // On Grp
								for($k=0; $k<count($sel_mems); $k++){
									if(!in_array($sel_mems[$k], $each_grp[1])){
										$grp_set[0][$grp_i][0][$i][0][1]["grp_arr"][$j][1][] = $sel_mems[$k];
									}
								}
							}else{
								if($grp_set[0][$grp_i][0][$i][0][1]["controls"][1] == 1){ // Strict: Mem cannot be pressent in more than 1 grp
									for($k=0; $k<count($sel_mems); $k++){
										$presence = $objs[2]->val_exist_1($sel_mems[$k], $each_grp[1]);
										if($presence[0] == 1){ // If found
											array_splice($grp_set[0][$grp_i][0][$i][0][1]["grp_arr"][$j][1], $presence[1], 1);
										}
									}
								}
							}
						}
					}
				}
				$grp_set[0] = $objs[2]->file_data($grp_set[0], $grp_set[1], false);
			}
			
			if($action[1][0] == 1){
				print_r($new_data);
				echo "<br /><br />";
				grp_funcs($new_data[0], $sel_lvl, $tbs_obj, [0, 1]); // Process Request
			}
		}
		
		/* $collections = array($grp_set[0][$grp_i][0][0]);
		for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){ // Filter to get grps that are On
			$get_grp_data = grp_funcs($grp_set[0][$grp_i][0][$i], array(), $tbs_obj, [0, 0]); // Filter by Controls
			if(count($get_grp_data) > 0){
				$collections[] = $get_grp_data;
			}
		}
		$grp_set[0][$grp_i][0] = $collections; */
		// $filter_data = filter_comm_labels($grp_set[0][$grp_i][0], $mem_data, $tbs_obj);
		$filter_data = filter_comm_labels($grp_set[0][$grp_i], $mem_data, $tbs_obj);
		$grp_set[0][$grp_i][0] = $filter_data[0];

		$homeGrp_info = array();
		for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){
			$grp_info = $grp_set[0][$grp_i][0][$i][0][0][0];
			
			if($grp_info[0][2] == 1){ // Is the Label Connection to Host On?
				$grp_path = $sel_lvl;
				$grp_num = $grp_set[0][$grp_i][0][$i][1];
				if($grp_info[0][0] == 2){
					$grp_path = $grp_info[1];
					$grp_num = $grp_info[0][1];
				}
				$mem_rec_0 = $tbs_obj[0]->find_by_id($grp_info[2][1], "id");
				$homeGrp_info[] = array(array(get_org_letterHeading($grp_path), $grp_path), array($objs[2]->dateTo_string($grp_info[2][0]), $mem_data[$mem_rec_0->f_id]), array($grp_num));
			}
		}
		
		
		/* for($i=0; $i<count($filter_data[1][0]); $i++){
			print_r($filter_data[1][0][$i]);
			echo "<br /><br />";
		} */
		
		
		
		// Get the Group Member's Data
		// $native = $new_data[2][1];
		// print_r($new_data[1][1]);
		$native = $new_data[1][1][0]-1; // Always incremented in JS
		$get_data = get_lvl_grp($sel_lvl, $mem_data, $native, $tbs_obj, $objs[1]->org_id[0]);
		$get_data = array(array(get_mems_onType($get_data, $curr_state[0]), $get_data[0][1]), $get_data[1]);
		
		// $data = array($get_data, $curr_state, array($grp_set[0][$grp_i], array(), $foreignGrps, $filter_data[1]));
		// $sel_path_name = array(get_org_letterHeading($sel_lvl), $sel_lvl);
		// $data = array($get_data, $curr_state, array(array($grp_set[0][$grp_i], $sel_path_name), array(), $foreignGrps, $filter_data[1]));
		$data = array($get_data, $curr_state, array(array($grp_set[0][$grp_i], $homeGrp_info), array(), $foreignGrps, $filter_data[1]));

		// $new_session->message($new_core_6->combine_all_messages);
		// $history = $new_core_6->save_userHistory($content, $U->id);
	}
	
	$json = json_encode(array("data"=>$data, "mode"=>$mode));
	echo $json;
?>