import { readDB, writeDB } from "../helpers/fileHelper.js";

export const getGadgets = async (req, res) => {
  const data = readDB();
  res.json(data.gadgets);
};

export const update = async (req, res) => {
  const { id } = req.params;
  let index;
  const newData = req.body;
  let data = readDB();

  //find old data of gadget and set index to it's location in the array
  let oldData = data.gadgets.find((item, i) => {
    index = i;
    return item.id === id;
  });

  if (!oldData) {
    return res.status(404).send("gadget not found");
  }
  // using the spread operator to update the data at the index received.
  data.gadgets[index] = { ...data.gadgets[index], ...newData };

  //update the json file
  writeDB(data);

  res.status(200).send(data.gadgets);
};
