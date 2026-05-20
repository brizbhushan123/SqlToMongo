

const obj = new Object();

obj.changeDatatype = (key,table)=>{
  }
  obj.DataObject = (type)=> {
    data = {int:'int',
    varchar:'string',
    date:'date',
    tinyint:'int',
    text:'string',
    datetime:'date',}
    for (const property in data) {
      if(property == type){
          return data[property];
      }
    }

  }
  module.exports = obj;



  // db.createCollection("yourCollectionName", {
  //   validator: {
  //     $jsonSchema: {
  //       bsonType: "object",
  //       properties: {
  //         propertyName1: {
  //           bsonType: "string",
  //           // Add other validations if needed
  //         },
  //         propertyName2: {
  //           bsonType: "string",
  //           // Add other validations if needed
  //         },
  //         // ...other properties
  //       },
  //       required: ["propertyName1", "propertyName2"]
  //     }
  //   },
  //   indexes: [
  //     {
  //       key: { propertyName1: 1, propertyName2: 1 },
  //       unique: true
  //     }
  //     // Add additional indexes if needed
  //   ]
  // });
  // db.createCollection("video_view_count",{
  //   validator: {
  //     $jsonSchema: {
  //       bsonType: "object",
  //       required: ["ID","VIDEO_ID","STUDENT_ID"],
  //       properties: {
  //         ID: {
  //           bsonType: "int"
  //           },
  //         VIDEO_ID: {
  //           bsonType: "int"
  //           },
  //         STUDENT_ID: {
  //           bsonType: "int"
  //           }
  //         }
  //       }
  //     },
  //   indexes: [
  //     {
  //       key: { ID: 1,VIDEO_ID: 1,STUDENT_ID: 1},
  //       unique: true
  //       }
  //     ]
  //   });

    
