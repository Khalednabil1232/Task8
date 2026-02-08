import mongoose, { Types } from "mongoose";

export const create = async ({ model, data }) => {
    return await model.create(data);
};

export const find = async ({ model, filter = {}, options = {} }) => {
    const doc = model.find(filter);
    if (options.sort) {
    doc.sort(options.sort);
}
if (options.skip) {
    doc.skip(options.skip);
}
if (options.limit) {
    doc.limit(options.limit);
}
if (options.populate) {
    doc.populate(options.populate);
}

return await doc.exec();
};

export const findOne = async ({ model, filter = {}, options = {} }) => {
    const doc = model.findOne(filter);
if (options.skip) {
    doc.skip(options.skip);
}
return await doc.exec();
};

export const findById = async ({ model, id = {} }) => {
    const doc = model.findById(id);
    return await doc.exec();
};

export const findByIdAndUpdate = async ({model,id,data = {},options = {},}) => {
    const doc = model.findByIdAndUpdate(id, data, {
    new: true,
    overwrite: true,
    ...options,
});
return await doc.exec();
};

export const updateMany = async ({ model, filter = {}, up = {} }) => {
    const doc = model.updateMany(filter, up);
    return await doc.exec();
};

export const findByIdAndDelete = async ({ model, id }) => {
    const doc = model.findByIdAndDelete(new mongoose.Types.ObjectId(id));
    return await doc.exec();
};

export const deleteMany = async ({ model, userId = {} }) => {
    const doc = model.deleteMany(userId);
    return await doc.exec();
};
