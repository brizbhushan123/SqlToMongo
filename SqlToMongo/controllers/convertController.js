const convertModel = require('../model/convertModel');
const axios = require('axios');
const fs = require('fs');
const obj = new Object();
obj.getAlltables =  async(req,res)=>{
   table = await  convertModel.showTables();
    res.send({tableList:table});
}


function objectToText(obj, indentation = 0) {
    const indent = " ".repeat(indentation * 2);
  
    if (typeof obj !== 'object' || obj === null) {
      return JSON.stringify(obj); // Fallback to JSON.stringify for non-objects
    }
  
    const entries = Object.entries(obj);
  
    if (entries.length === 0) {
      return '{}'; // Handle empty objects
    }
  
    const formattedEntries = entries.map(([key, value]) => {
      const formattedKey = /^\d+$/.test(key) ? '' : `${key}: `;
      if (typeof value === "object") {
        const nestedText = objectToText(value, indentation + 1);
        return `${indent}${formattedKey}${nestedText}`;
      } else {
        return `${indent}${formattedKey}${JSON.stringify(value)}`;
      }
    });
  
    if (Array.isArray(obj)) {
      return `[\n${formattedEntries.join(',\n')}\n${indent}]`;
    } else {
      return `{\n${formattedEntries.join(',\n')}\n${indent}}`;
    }
  }
obj.createSchema = async(req,res) =>{
    table = await  convertModel.showTables();
    shemaModel = await convertModel.shemaModel(table);
   
    res.send({shemaModel});
}
obj.downloadSchema = async(req,res)=>{
    var url = process.env.ROOT_URL;
    axios.get(url)
    .then(function (response) {
      // handle success
      allTableData = response.data.shemaModel;
      str1  = '';
      for (const key in allTableData) {
      str1  += ` db.createCollection("${key}s",`;

      str1  +=  objectToText(allTableData[key][0]);
      str1  += `);`;
      str1  += ` db['${key}']s.createIndex(`;
      str1  += objectToText(allTableData[key][1].index);
      str1  += `,{unique: true});`;
      }
      fileNamme = `${process.env.DB_DATABASE}.txt`;
      fs.writeFile(fileNamme,str1,(err)=>{
        if(err) {
          return console.log(err);
      }
      res.send({url:url});
      })


    })
    .catch(function (error) {
      // handle error
      console.log(error);
    })
    .finally(function () {
      // always executed
    });

    
}
obj.descTable = async(req,res)=>{
 allTable = await convertModel.showTables();
 createTable = await convertModel.showCreateTable(allTable);
str1 = createTable.join(';');
 fileNamme = `${process.env.DB_DATABASE}_show.txt`;
      fs.writeFile(fileNamme,str1,(err)=>{
        if(err) {
          return console.log(err);
      }
      res.send({msg:"Done show create tables"});
      })


  
}
obj.tableLimit = async(req,res)=>{
  allTable = await convertModel.showTables();
  tableRow = await convertModel.selectTable(req.params);
  res.send([{table:allTable},{selectTable:tableRow}])
}
module.exports = obj;




