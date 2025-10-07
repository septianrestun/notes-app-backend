const { nanoid } = require("nanoid");
const notes = require("./notes");


// Menyimpan data
const addNoteHandler = (request, h) => {
    const { title, tags, body } = request.payload;

    // nanoid adalah library
    const id = nanoid(16);

    const createdAt = new Date().toISOString();
    const updateAt = createdAt;

    const newNote = {
        title, tags, body, id, createdAt, updateAt,
    };

    // push data 
    notes.push(newNote);


    const isSuccess = notes.filter((note) => note.id === id).length > 0;


    if (isSuccess) {
        const response = h.response({
            status: "success",
            message: "Catatan berhasil ditambahkan",
            data: {
                noteId: id,
            },
        });
        response.code(201);
        return response;
    }

    const response = h.response({
        status:"fail",
        message: "Catatan gagal ditambahkan",
    });

    response.code(500);
    return response;
}

// Fungsi Tampilkan data
const getAllNotesHandler = ()=> ({
    status: "success",
    data: {
        notes,
    }
});

// Tampilkan data dari ID
const getNotesById = (request, h) => {
    const {id} = request.params;

    const note = notes.filter((n) => n.id === id)[0];


    if (note !== undefined) {
        return{
            status: 'success',
            data: {
                note,
            }
        }
    };

    const response = h.response({
        status: "fail",
        message: "Catatan tidak ditemukan",
    });
    response.code(404);
    return response;
}

// Fungsi Ubah Data
const editNoteByIdHandler = (request, h) => {
    const {id} = request.params;

    const {title, tags, body} = request.payload;

    const updateAt = new Date().toISOString();


    // mendapatkan array
    const index = notes.findIndex((note) => note.id === id);

    if (index !== -1) {
        notes[index] = {
            ...notes[index],
            title,
            tags,
            body,
            updateAt,
        };

        const response = h.response({
            status: "success",
            message: 'Catatan berhasil diubah',
        });
        response.code(200);
        return response;
    }
    const response = h.response({
        status: "fail",
        message: "ID tidak ditemukan",
    });
    response.code(404);
    return response;
}

const deleteNoteByHandler = (request, h) => {
    const {id} = request.params;

    const index = notes.findIndex((note) => note.id === id);

    if (index !== -1) {
        notes.splice(index,1);
        const response = h.response({
            status: 'success',
            message: 'Catatan berhasil dihapus'
        });
        response.code(200);
        return response;
    }

    const response = h.response({
        status:'fail',
        message:'catatan gagal dihapus, data tidak ditemukan',
    });
    response.code(404);
    return response;

}

module.exports = {addNoteHandler, getAllNotesHandler, getNotesById, editNoteByIdHandler, deleteNoteByHandler};