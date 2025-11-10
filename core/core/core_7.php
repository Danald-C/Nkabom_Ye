<?php
	require_once("../core_1.php");
?>
<?php
	
	$action = @$_REQUEST['action'];
	$mode = @$_REQUEST['mode'];

	// $action = []; //
	// $mode = "grp-1"; //
	
	$data = array();
	
	if(isset($mode)){
		if($mode == "grp-1"){
			processor_1($action);
			$mode = "grp-1";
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
		file_put_contents($objs[2]->get_dir.DS."debug.json", $action); // Save Debug
		// $action = file_get_contents($objs[2]->get_dir.DS."debug.json"); // Get Debug
		// ->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->->

		$action = json_decode($action, true);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		
		$sel_lvl = $objs[1]->org_id[2];
		
		$this_data = get_lvl_grp_1($sel_lvl, $objs[1]->org_id[0]);
		$grp_set = $this_data[1];
		$grp_i = get_lvl_i($sel_lvl[2], $grp_set[0], 1);
		
		$lvl_set = $this_data[2];
		$lvl_set_i = get_lvl_i($sel_lvl[1], $lvl_set[0]);
		
		$mem_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_1"), "data_1.json"); // Org directory
		$mem_data = $objs[2]->file_data("", $mem_data_file, true);

		if($action[1][1] == 1){  // Create Grp Label
			$lvl_set[0][$lvl_set_i][4] += 1;
				
			$mem_id = get_mem_id($objs[1]->u_id, $objs[1]->org_id[0], $tbs_obj, 0);
			$grp_descripion = array(array(array($new_data["controls"][2], 0, 0), $sel_lvl, array(date("Y-m-d"), $mem_id[0])), array(array(), array()));
			// $grp_descripion[0]: Info
			// $grp_descripion[0][0]: Ownership
			// $grp_descripion[0][0][0]: Type 0'Local' / 1 'Foreign'
			// $grp_descripion[0][0][1]: If Type is 0, then 0; Else if Type is 1 then Foreign Grp Num
			// $grp_descripion[0][1]: Path
			// $grp_descripion[0][2]: Extra
			// $grp_descripion[0][2][0]: Date Create
			// $grp_descripion[0][2][1]: Created By 'mem id'
			// $grp_descripion[1]: Community Data
			// $grp_descripion[1][0]: Community Accepted 'paths'
			// $grp_descripion[1][1]: Community Request 'paths'
			$grp_set[0][$grp_i][0][] = array(array($grp_descripion, $new_data), $lvl_set[0][$lvl_set_i][4]);
			$grp_set[0] = $objs[2]->file_data($grp_set[0], $grp_set[1], false);
			
			$lvl_set[0] = $objs[2]->file_data($lvl_set[0], $lvl_set[1], false);
		}elseif($action[1][1] == 2){ // Change
			$grp_i_1 = get_lvl_i($action[1][0], $grp_set[0][$grp_i][0], 1); // Sub Grp Data
			$grp_set[0][$grp_i][0][$grp_i_1][0][1] = $new_data;
			$foreign_communities = $grp_set[0][$grp_i][0][$grp_i_1][0][0][1]; // [0] Joined; [1] incoming
			
			for($i=0; $i<count($foreign_communities[0]); $i++){
				$each_comm = $foreign_communities[0][$i]; // [0] Comm Path; [1] Grp state 0'has not been changed'/1'has been changed'
				if($each_comm[1] == 0){
					$grp_set[0][$grp_i][0][$grp_i_1][0][0][1][0][$i][1] = 1; // Grp state
				}
			}
			$grp_set[0] = $objs[2]->file_data($grp_set[0], $grp_set[1], false);
		}elseif($action[1][1] == 3){
			if($action[1][0] == 0){
				grp_funcs($new_data, $sel_lvl, $tbs_obj, [0, 1]); // Process Request
			}
			if($action[1][0] == 1){
				$grp_set = grp_funcs($new_data, $sel_lvl, $tbs_obj, [0, 2]); // Accept Request
			}
			if($action[1][0] == 2){
				$grp_set = grp_funcs($new_data, $sel_lvl, $tbs_obj, [0, 3]); // Remove Migrant/Guest Grp
			}
		}
		
		/* $get_subscribed = array();
		for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){ // Skip 0 'main grp'
			$grp_data = $grp_set[0][$grp_i][0][$i][0]; // [1] is grp num
			$grp_descripion = $grp_data[0];
			$grp_info = $grp_descripion[0];
			$grp_ownership = $grp_info[0];
			// if($grp_ownership[0] == 1){ // Foreign [1] foreign num
			if($grp_ownership[0] == 2){ // Foreign [1] foreign num
				$get_subscribed[] = array($grp_info[1], $grp_ownership[1]);
			}
		} */
		// $foreignGrps = getAll_foreignGrps($lvl_set[0], $lvl_set_i, $sel_lvl, $get_subscribed); // Only focus on grps on same lvl & lvls above 'NEVER GO TO LVLS BELOW'
		$foreignGrps = getAll_foreignGrps($lvl_set[0], $lvl_set_i, $sel_lvl, $mem_data, $tbs_obj); // Only focus on grps on same lvl & lvls above 'NEVER GO TO LVLS BELOW'
		
		/* $filter_data = filter_grps($grp_set[0][$grp_i][0], $mem_data, $tbs_obj);
		$grp_set[0][$grp_i][0] = $filter_data[0]; */
		
		$grps_info = grp_funcs($mem_data, $sel_lvl, $tbs_obj, [0, 4]); // Migrant Extra Data


		/* for($i=0; $i<count($foreignGrps); $i++){
			print_r($grp_set[0][$grp_i][0][1]);
		} */
		
		// $data = array($grp_set[0][$grp_i], $grps_info, $foreignGrps);
		$homeGrp_info = array();
		for($i=1; $i<count($grp_set[0][$grp_i][0]); $i++){
			$grp_info = $grp_set[0][$grp_i][0][$i][0][0][0];
			
			// if($grp_info[0][0] == 0 || $grp_info[0][0] == 1){
				// $homeGrp_info = array(get_org_letterHeading($sel_lvl), $sel_lvl);
				// print_r($grp_info[0]);
				// if($grp_info[0][0] == 2 && $grp_info[0][2] == 1){ // Is the Label's connection to the Host On?
					$grp_path = $sel_lvl;
					$grp_num = $grp_set[0][$grp_i][0][$i][1];
					if($grp_info[0][0] == 2){ // Foriegn/Guest
						$grp_path = $grp_info[1];
						$grp_num = $grp_info[0][1];
					}
					$mem_rec_0 = $tbs_obj[0]->find_by_id($grp_info[2][1], "id");
					$homeGrp_info[] = array(array(get_org_letterHeading($grp_path), $grp_path), array($objs[2]->dateTo_string($grp_info[2][0]), $mem_data[$mem_rec_0->f_id]), array($grp_num));
				// }
			// }
		}

		$data = array(array($grp_set[0][$grp_i], $homeGrp_info, $sel_lvl), $grps_info, $foreignGrps);
	}
	
	$json = json_encode(array("data"=>$data, "mode"=>$mode));
	echo $json;
?>