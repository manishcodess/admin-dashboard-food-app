
const { MongoClient } = require('mongodb');//mongoclient is a class
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL user password cluster
const url = 'mongodb+srv://manish:Manish12345@manishcluster.geu9aei.mongodb.net/myDB?retryWrites=true&w=majority';
const client = new MongoClient(url);//client is a object

// Database Name
const dbName = 'coderarmy';

async function main() {
  // Use connect method to connect to the server/cluster
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);//kia databse me jana h
  const collection = db.collection('user');//kis collection ,e jana h
 
//
await collection.deleteMany({});
console.log("Cleared old data");


const insertResult = await collection.insertMany([{"name":"newboy", bal: 100 }, { bal: 2 }, { bal: 3 }]);
// console.log('Inserted documents =>', insertResult);


//
 const findResult = await collection.find({}).toArray();//network call .toarray krta h not
// //collection
// console.log('Found documents =>', findResult);
let peps=0;
let bal=0;
for await(let doc of findResult){
    console.log(doc,"update hua");
    peps++;
    bal=doc.bal+bal;
}
console.log("total peps are",peps,"total balance is",bal);

  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());