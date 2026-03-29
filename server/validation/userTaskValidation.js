import joi from '@hapi/joi'

const userTaskValidation = (body) => {
    const ownShema = joi.object({
        title: joi.string().min(1).max(30).required(),
        isDone: joi.boolean().required()
    })

    return ownShema.validate(body)
}

export default userTaskValidation