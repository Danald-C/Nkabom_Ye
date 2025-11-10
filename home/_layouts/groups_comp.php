<?php
	function groupList_struct(){
?>
        <select id="type-1" class="small">
            <option value=0>Home</option>
            <option value=1>Foreign</option>
        </select><!-- type-2 -->
        <select id="type-1-0-0" class="small">
            <option value=0>All</option>
            <option value=1 selected>Local</option>
            <option value=2>Mixed</option>
        </select><!-- status -->
        <select id="type-1-1-0" class="medium" style="display: none;">
            <option value=0>All</option>
            <option value=1>Subscribed</option>
            <option value=2>Unsubscribed</option>
        </select>
        <select id="label"></select>
        <select id="grps"></select>
        <div id="comm-grps">
            <select id="view-1" class="medium" style="display: none;"></select>
            <select id="view-2" class="medium" style="display: none;">
                <option value=0>By Both</option>
                <option value=1>By Guest/Us</option>
                <option value=2>By Host/Origin</option>
            </select>
        </div>
        <a href="#" id="grp-req" class="btn red" style="display: none;">Subscribe <strong style="font-size: 1.2em;">&#x2713;</strong></a>
<?php
    }
?>