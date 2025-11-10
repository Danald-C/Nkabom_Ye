<div class='select-container one mems-disp-state'>
            <select>
                <option value=0 <?php echo ($curr_state == 0) ? "selected" : ""; ?> >All Members</option>
                <option value=1 <?php echo ($curr_state == 1) ? "selected" : ""; ?> >Active Members</option>
                <option value=2 <?php echo ($curr_state == 2) ? "selected" : ""; ?> >Member Rating</option>
                <option value=3 <?php echo ($curr_state == 3) ? "selected" : ""; ?> >Inactive Members</option>
                <option value=4 <?php echo ($curr_state == 4) ? "selected" : ""; ?> >Superiors (Those in-charge)</option>
                <option value=5 <?php echo ($curr_state == 5) ? "selected" : ""; ?> >Birthdays</option>
                <!-- <option value=6 <?php //echo ($curr_state == 6) ? "selected" : ""; ?> >Waiting</option>
                <option value=7 <?php //echo ($curr_state == 7) ? "selected" : ""; ?> >Invitation</option> -->
            </select>
            <div class='mems-type'>
                <div class='all-mems'>
                    <a href='#' title='All Active Members..'></a>
                    <a href='#' title='All Inactive Members..'></a>
                </div>
                <div class='all-actives'>
                    <a href='#' title='Admin..'></a>
                    <a href='#' title='All Super Users..'></a>
                    <a href='#' title='All Ordinary Users..'></a>
                    <a href='#' title='All Members (Who are not Users)..'></a>
                </div>
                <div class='mem-status'>
                    <a href='#' title='Always Present..'></a>
                    <a href='#' title='Absent few times..'></a>
                    <a href='#' title='Absent a lot of times..'></a>
                    <a href='#' title='Always Absent..'></a>
                </div>
                <div class='all-inactives'>
                    <a href='#' title='Manually turned off (Member is alive)..'></a>
                    <a href='#' title='Manually turned off (Member is dead)..'></a>
                    <a href='#' title='Automatically turned off (Member is alive/dead)..'></a>
                </div>
                <div class='all-superiors'>
                    <a href='#' title=''></a>
                </div>
                <div class='birthdays'>
                    <a href='#' title='Days ago..'></a>
                    <a href='#' title='Yesterday..'></a>
                    <a href='#' title='Today..'></a>
                    <a href='#' title='Tomorrow..'></a>
                    <a href='#' title='Days away..'></a>
                </div>
                <!-- <div class='waiting'>
                    <a href='#' title='Incoming Members at the door..'></a>
                </div>
                <div class='invitation'>
                    <a href='#' title='Received from outside..'></a>
                    <a href='#' title='Sent out..'></a>
                </div> -->
            </div>
        </div>
        <div class='mems-disp-state two select-container'>
            <select>
                <option value=0>All</option>
                <option value=1>Natives</option>
                <option value=2>Non-Natives</option>
            </select>
            <!-- <label><input type="checkbox" /> Natives</label> -->
    
        <div>
    <div class='mems-disp-state three select-container'>
        <select>
            <option value=0>All</option>
            <option value=1>Selected</option>
            <option value=2>Non-Selected</option>
        </select>
    </div>