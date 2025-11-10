SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

-- 
-- Table structure for table `data_1` 
-- 

DROP TABLE IF EXISTS `data_1`;
CREATE TABLE `data_1` (
`id` int(11) NOT NULL auto_increment,
`f_id` int(11) NOT NULL,
`gender` text NOT NULL,
`dob` date NOT NULL,
`nationality` text NOT NULL,
`occupation` varchar(200) NOT NULL,
`marital_status` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_1` 
-- 

INSERT INTO `data_1` (`id`, `f_id`, `gender`, `dob`, `nationality`, `occupation`, `marital_status`) VALUES (1, 0, 'F', '1984-06-07', 'Ghana', '', 0), (2, 1, 'M', '1988-03-04', 'Ghana', '', 0), (3, 2, 'F', '1992-09-23', 'Ghana', '', 0), (4, 3, 'M', '0000-00-00', '', '', 0), (5, 4, 'F', '2000-05-13', 'Ghana', '', 0), (6, 5, 'F', '2002-06-28', '', '', 0), (7, 6, 'M', '2024-11-10', '', '', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_2` 
-- 

DROP TABLE IF EXISTS `data_2`;
CREATE TABLE `data_2` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`f_name` varchar(100) NOT NULL,
`o_name` varchar(100) NOT NULL,
`l_name` varchar(100) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_2` 
-- 

INSERT INTO `data_2` (`id`, `m_id`, `f_name`, `o_name`, `l_name`) VALUES (1, 1, 'Felicia', '', 'Boateng'), (2, 2, 'Gideon', '', 'Darko'), (3, 3, 'Sheila', '', 'Osei'), (4, 4, 'Roger', '', 'Ankrah'), (5, 5, 'Felicia', '', 'Osei'), (6, 6, 'Florence', '', 'Darko'), (7, 7, 'Enoch', '', 'Gyimah');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_3` 
-- 

DROP TABLE IF EXISTS `data_3`;
CREATE TABLE `data_3` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`dedi_date` date,
`dedi_by` varchar(200) NOT NULL,
`bapt_date` date,
`bapt_by` varchar(200) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_3` 
-- 

INSERT INTO `data_3` (`id`, `m_id`, `dedi_date`, `dedi_by`, `bapt_date`, `bapt_by`) VALUES (1, 1, '0000-00-00', '', '0000-00-00', ''), (2, 2, '0000-00-00', '', '0000-00-00', ''), (3, 3, '0000-00-00', '', '0000-00-00', ''), (4, 4, '0000-00-00', '', '0000-00-00', ''), (5, 5, '0000-00-00', '', '0000-00-00', ''), (6, 6, '0000-00-00', '', '0000-00-00', ''), (7, 7, '0000-00-00', '', '0000-00-00', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_4` 
-- 

DROP TABLE IF EXISTS `data_4`;
CREATE TABLE `data_4` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`contact` varchar(50) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_4` 
-- 

INSERT INTO `data_4` (`id`, `m_id`, `contact`, `active`) VALUES (1, 1, '+233246545040', 1), (2, 2, '+233249246167', 1), (3, 3, '+233558244996', 1), (4, 4, '+233249246167', 1), (5, 5, '+233558244996', 1), (6, 6, '+233558244996', 1), (7, 7, 0207501054, 1), (8, 2, '+233558244996', 0);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_5` 
-- 

DROP TABLE IF EXISTS `data_5`;
CREATE TABLE `data_5` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`email` varchar(200) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_5` 
-- 

INSERT INTO `data_5` (`id`, `m_id`, `email`, `active`) VALUES (1, 1, 'akdonyinah@gmail.com', 1), (2, 2, 'aldave2010@yahoo.com', 1), (3, 3, 'helenaboatemaa@gmail.com', 1), (4, 4, 'aldave2010@yahoo.com', 1), (5, 5, 'helenaboatemaa@gmail.com', 1), (6, 6, 'aldave2010@yahoo.com', 1), (7, 7, 'helenaboatemaa@gmail.com', 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_6` 
-- 

DROP TABLE IF EXISTS `data_6`;
CREATE TABLE `data_6` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`nation` varchar(150) NOT NULL,
`state_province` varchar(150) NOT NULL,
`city` varchar(150) NOT NULL,
`h_address` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_6` 
-- 

INSERT INTO `data_6` (`id`, `m_id`, `nation`, `state_province`, `city`, `h_address`) VALUES (1, 1, '', '', '', ''), (2, 2, 'Nation', '', '', ''), (3, 3, 'Nation', '', '', ''), (4, 4, 'Nation', '', '', ''), (5, 5, 'Nation', '', '', ''), (6, 6, 'Nation', '', '', ''), (7, 7, 'Nation', '', '', '');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_7` 
-- 

DROP TABLE IF EXISTS `data_7`;
CREATE TABLE `data_7` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`date` date,
`taken_by` int(11) NOT NULL,
`type` tinyint(4) NOT NULL,
`active` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_7` 
-- 

INSERT INTO `data_7` (`id`, `m_id`, `date`, `taken_by`, `type`, `active`) VALUES (1, 1, '2024-05-15', 0, 1, 1), (2, 2, '2024-05-15', 1, 1, 1), (3, 3, '2024-05-15', 1, 1, 1), (4, 4, '2024-06-04', 1, 1, 1), (5, 5, '2024-06-04', 1, 1, 1), (6, 6, '2024-06-06', 1, 1, 1), (7, 7, '2024-06-06', 1, 1, 1);

-- --------------------------------------------------------

-- 
-- Table structure for table `data_8` 
-- 

DROP TABLE IF EXISTS `data_8`;
CREATE TABLE `data_8` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`status` tinyint(4) NOT NULL,
`auto_off` tinyint(4) NOT NULL,
`data_progress` tinyint(4) NOT NULL,
`native` varchar(150) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_8` 
-- 

INSERT INTO `data_8` (`id`, `m_id`, `status`, `auto_off`, `data_progress`, `native`) VALUES (1, 1, 1, 1, 2, '1_4_1'), (2, 2, 1, 1, 4, '1_1_1'), (3, 3, 1, 1, 3, '1_1_1'), (4, 4, 1, 1, 3, '1_4_1'), (5, 5, 1, 1, 3, '1_4_1'), (6, 6, 1, 1, 3, '1_3_3'), (7, 7, 1, 1, 3, '1_3_3');

-- --------------------------------------------------------

-- 
-- Table structure for table `data_9` 
-- 

DROP TABLE IF EXISTS `data_9`;
CREATE TABLE `data_9` (
`id` int(11) NOT NULL auto_increment,
`m_id` int(11) NOT NULL,
`l_name` varchar(50) NOT NULL,
`m_name` varchar(50) NOT NULL,
`s_name` varchar(50) NOT NULL,
`state` tinyint(4) NOT NULL,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8;

-- --------------------------------------------------------

-- 
-- Dumping data for table `data_9` 
-- 

INSERT INTO `data_9` (`id`, `m_id`, `l_name`, `m_name`, `s_name`, `state`) VALUES (1, 1, '', '', '', 0), (2, 2, '', '', '', 0), (3, 3, '', '', '', 0), (4, 4, '1_0_4_l_name.jpg', '1_0_4_m_name.jpg', '1_0_4_s_name.jpg', 1), (5, 5, '', '', '', 0), (6, 6, '', '', '', 0), (7, 7, '', '', '', 0);

-- --------------------------------------------------------

SET FOREIGN_KEY_CHECKS = 1;

