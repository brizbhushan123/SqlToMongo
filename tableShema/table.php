<?php
$db = '';
$conn = mysqli_connect("","","","$db");
$qry  = mysqli_query($conn,"show tables");
$tableArr = array();
$key = "Tables_in_$db";
$p=0;
while($row = mysqli_fetch_assoc($qry)){
$tableArr[$p] = $row[$key];
$p++;
}









?>