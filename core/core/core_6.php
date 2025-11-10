<?php
	require_once("../core_1.php");
?>
<?php
	
	$action = @$_REQUEST['action'];
	$mode = @$_REQUEST['mode'];

	// $action = []; //
	// $mode = "sms-1"; //
	
	$data = array();
	
	if(isset($mode)){
		if($mode == "sms-1"){
			processor_1($action);
			$mode = "sms-1";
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
        // print_r($action);
		$objs[2]->filter_array($action[0], 0);
		$new_data = $action[0];
		
		$sel_lvl = $objs[1]->org_id[2];
		
		$date = date("Y-m-d");
		$data_controls = gen_data_controlFile(array("data_3", comp_control_filename(array(array($sel_lvl, 0)))), $date);
		for($i=0; $i<count($data_controls); $i++){
            $sms_name = comp_control_filename(array(array($sel_lvl, 0)), $data_controls[$i][0], 1);
			if(!$objs[2]->fileExists(1, array(org_data($objs[1]->org_id[0])[1], "data_3"), $sms_name.".json")){ // The file does not exist
				$sms_data = $objs[2]->file_data(array(), array(1, array(org_data($objs[1]->org_id[0])[1], "data_3"), $sms_name.".json"), false);
			}
		}
		
		$sms_data_file = array(1, array(org_data($objs[1]->org_id[0])[1], "data_3"), comp_control_filename(array(array($sel_lvl, 0)), $date, 1).".json");
		$sms_data = $objs[2]->file_data("", $sms_data_file, true);
		
		if($action[1] == 1){
			for($i=0; $i<count($new_data[1]); $i++){
				$sms_data[] = array($new_data[1][$i], 1);
			}
			$sms_data = $objs[2]->file_data($sms_data, $sms_data_file, false);
		}
/* // SEND SMS
$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => 'https://sms.arkesel.com/api/v2/sms/send',
    CURLOPT_HTTPHEADER => ['api-key: cE9QRUkdjsjdfjkdsj9kdiieieififiw='],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => '',
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 0,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => 'POST',
    CURLOPT_POSTFIELDS => http_build_query([
        'sender' => 'Helloworld',
        'message' => 'Welcome to Arkesel SMS API v2. Please enjoy the experience.',
        'recipients' => ['233542336719', '233268155768', '22354674948']
    ]),
]);

$response = curl_exec($curl);

curl_close($curl);
echo $response;


// SCHEDULE SMS
$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => 'https://sms.arkesel.com/api/v2/sms/send',
    CURLOPT_HTTPHEADER => ['api-key: cE9QRUkdjsjdfjkdsj9kdiieieififiw='],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => '',
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 0,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => 'POST',
    CURLOPT_POSTFIELDS => http_build_query([
        'sender' => 'Helloworld',
        'message' => 'Welcome to Arkesel SMS API v2. Please enjoy the experience.',
        'recipients' => ['233542336719', '233268155768'],
        'scheduled_date' => '2021-03-17 07:00 AM'
    ]),
]);

$response = curl_exec($curl);

curl_close($curl);
echo $response;

// SEND SMS WITH DELIVERY WEBHOOK
$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL => 'https://sms.arkesel.com/api/v2/sms/send',
    CURLOPT_HTTPHEADER => ['api-key: cE9QRUkdjsjdfjkdsj9kdiieieififiw='],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => '',
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 0,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => 'POST',
    CURLOPT_POSTFIELDS => http_build_query([
        'sender' => 'Helloworld',
        'message' => 'Welcome to Arkesel SMS API v2. Please enjoy the experience.',
        'recipients' => ['233542336719', '233268155768'],
        'callback_url' => 'https://google.com'
    ]),
]);

$response = curl_exec($curl);

curl_close($curl);
echo $response;
 */
		
		$data = array($new_data);
	}
	
	$json = json_encode(array("data"=>$data, "mode"=>$mode));
	echo $json;
?>