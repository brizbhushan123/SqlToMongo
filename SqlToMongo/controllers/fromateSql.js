const dataType = require('./dataType');
const obj = new Object();
const tableList = new Object();

obj.formate = (results)=>{
    let row = Object.values(JSON.parse(JSON.stringify(results)));
    count = row.length;
    for (let i = 0; i < count; i++) {
      tableList[i] = Object.values(row[i])[0];
     
    }
   return tableList;
}
obj.descFromate = async (table)=>{
const requireArray = new Array();
const propertiesObject = new Object();
const jsonSchema = new Object();
count = table.length;
columnObj = new Object();
p=0;
q = 0;
const validator = new Object();
let index = new Object();
for (let j = 0; j < count; j++) {
    let dummy = new Object();
    

    if(table[j].Null == 'NO'){
      requireArray[p] =  table[j].Field;
      p++;
    }
    dummy['bsonType'] = await dataType.DataObject(table[j].Type.split('(')[0]);
    if(table[j].Key=='PRI' || table[j].Key=='UNI'){
      if(table[j].Field !=null){
        index[table[j].Field] = 1;
      }
      
    }
 propertiesObject[table[j].Field] = dummy;

}
jsonSchema.bsonType = "object"
jsonSchema.required = requireArray
jsonSchema.properties = propertiesObject
validator.$jsonSchema = jsonSchema

return [{validator:validator},{index}];

}


module.exports = obj;