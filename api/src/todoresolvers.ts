import { pool } from "./db";
export const resolvers={
    Query:{
        todos:async()=>{
            const result=await pool.query(
                'SELECT * FROM todos ORDER BY id DESC'
            );
            return result.rows;
        },
    },
    Mutation:{
        addTodo:async(_:any,{title,description,completed}:any)=>{
            const result=await pool.query(`
                INSERT INTO todos (title, description, completed)
         VALUES ($1, $2, $3)
         RETURNING *
                `,
            [title,description,completed ?? true]);
            return result.rows[0]
        },
        updateTodo:async(_:any,{id,description,completed}:any)=>{
            const result=await pool.query(`UPDATE todos
         SET
           description = COALESCE($2, description),
           completed = COALESCE($3, completed)
         WHERE id = $1
         RETURNING *`,[id, description, completed]);
            return result.rows[0];
        },
        deleteTodo:async(_:any,{id}:any)=>{
            await pool.query(`DELETE FROM todos WHERE id = $1`,[id]);
            return true;

        }

    }


}
// COALESCE(value1, value2, ..., valueN)
// Returns the first non-null value in the list.
// description = COALESCE($2, description)

// $2 → new description sent from client

// If $2 is NOT null/undefined, use it → updates description

// If $2 is null/undefined, use description → keeps old value