const db = require('../db/db');
const formate = require('../controllers/fromateSql');
const { resolve } = require('path');
const { rejects } = require('assert');
const { table } = require('console');
const obj = new Object();
const pool = db.mysql;
const tableList = new Object();
obj.showTables = async()=>{
    try {    
    const results = await new Promise((resolve,rejects)=>{
        pool.query('SHOW TABLES', (error, results) => {
            if (error) {
                rejects(error);
              } else {
                resolve(results);
              };
          });
    });
    data =  formate.formate(results);
    return  data ;
    } catch (error) {
        console.error('Error executing query:', error);
       // return error;
        throw error;
        
    }
}

obj.shemaModel = async(tableList)=>{
    tableArr =  Object.values(tableList);
    countTables =  Object.values(tableList).length;
    allTable = await new Object();
    
 for (let i = 0; i < countTables; i++) {
   str =   'DESC '+tableList[i];

   // str =   'DESC student';
    try {
        results = await new Promise((resolve,rejects)=>{
        pool.query(`${str}`,(error,results)=>{
            if (error) {
                rejects(error);
            } else {
                resolve(results);
            }
        })

        });

       data = await formate.descFromate(results);
       allTable[tableList[i]] = data;
       
    } catch (error) {
        console.error('Error executing query:', error);
        // return error;
         throw error;
    } 
}

return allTable;

}
obj.showCreateTable = async (allTable)=>{
 ceateTable = new Array();
let count = Object.values(allTable).length;
for (let i = 0; i < count; i++) {
    let qry = 'show create table '+allTable[i];

    try {
         result = await new Promise((resolve,rejects)=>{
            pool.query(qry,(error,result)=>{
                if (error) {
                    rejects(error);
                }else{
                    resolve(result)
                }

            })


        })
        ceateTable[i] = result[0]['Create Table'];
    } catch (error) {
        throw error;
        
    }
}
return ceateTable;
}

obj.selectTable = async (arg)=>{
    try {
        result = await new Promise((resolve,rejects)=>{
            pool.query(`SELECT  * FROM ${arg.table} LIMIT ${arg.limit}`,(error,result)=>{
                if (error) {
                    rejects(error);
                    
                }else{
                    resolve(result);
                }
            })

        })
        const transformedResults = result.map(result => {
            if(result.ID){
                delete result.ID; 
            }else if(result.id){
                delete result.id;
            }
            return Object.assign({}, result);
          });

         return transformedResults;
    } catch (error) {
        throw error
        
    }
}
module.exports = obj;