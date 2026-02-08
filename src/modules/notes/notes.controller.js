import {Router} from "express"
import * as NS from "./notes.service.js"
import {auth} from "../../common/tokens/auth.middleware.js"

const notesRouter = Router()

notesRouter.post("/add" , auth, NS.getNotesWithID )
notesRouter.patch("/update" , auth, NS.updateTitle )
notesRouter.get("/note-content" , auth, NS.getNoteContent )
notesRouter.get("/paginate-sort" , auth, NS.getNotesPaginated )
notesRouter.get("/note-with-email" , auth, NS.getNotesWithEmail )
notesRouter.delete("/delete" , auth, NS.deleteOneNote )
notesRouter.get("/:noteId" , auth, NS.getNoteId )
notesRouter.delete("/:noteId" , auth, NS.deleteAllUserNotes )
notesRouter.patch("/:noteId" , auth, NS.updateNote )
notesRouter.get("/aggregate", auth,NS.getNotesAggregate)
notesRouter.put("/:noteId" , auth, NS.putNote )



export default notesRouter