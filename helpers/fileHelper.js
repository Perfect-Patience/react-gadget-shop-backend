import fs from 'fs'
import path from 'path'


const dbFile = path.join(process.cwd(), "data", "db.json");


export const readDB = () => {
    const data = fs.readFileSync(dbFile, 'utf-8');
    return JSON.parse(data);
}

console.log(readDB())

export const writeDB = (data) => {
    fs.writeFileSync(dbFile, JSON.stringify(data, null , 2))
}

