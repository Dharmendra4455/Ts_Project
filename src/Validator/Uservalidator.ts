import joi from 'joi'

export const CreateuserSchema = joi.object({
    name:joi.string().required(),
    age:joi.number().required(),
    Course:joi.string().required(),
    College:joi.string().required()
})
export const UpdateuserSchema =joi.object({
    name:joi.string().optional(),
    age:joi.number().optional(),
    Course:joi.string().optional(),
    College:joi.string().optional()

})