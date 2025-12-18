import { Modal, Form, Input, Switch, Button } from "antd";
import { useMutation } from "@apollo/client/react";
import { ADD_TODO,UPDATE_TODO } from "../../graphql/mutations/Todo-Mutations";
import { useEffect } from "react";
export default function TaskModal({isModalOpen,setIsModalOpen ,headerTitle,selectedTodo,refetchTodos}:any){
    const [form] = Form.useForm();
    const [addTodo]=useMutation(ADD_TODO)
    const [updateTodo]=useMutation(UPDATE_TODO)
    async function handleSubmit(values:any){
        console.log("Form Values:", values);
        if(selectedTodo){
            await updateTodo({
                variables:{id:selectedTodo.id,
                    description: values.description,
                    completed: values.completed,
                },
            })
        }
        else{
            await addTodo({
                variables: { title: values.title,
                    description: values.description,
                    completed: values.completed,},
              });
        }
    form.resetFields();
    setIsModalOpen(false);
    refetchTodos();
    }
    useEffect(()=>{
        if(selectedTodo){
            form.setFieldsValue({
                title: selectedTodo.title,
                description: selectedTodo.description,
                completed: selectedTodo.completed,
              });
        }
        else{
            form.resetFields()
        }
    },[selectedTodo,form])
    return(<>
    <Modal
     title={headerTitle}
    open={isModalOpen}
    onCancel={()=>setIsModalOpen(false)}
    footer={[
        <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={() => form.submit()}
          >
            Save
          </Button>,
    ]}
    
    >
        <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{completed:false}}
        >
            
            <Form.Item 
            label="Task Title" 
            name="title" 
            rules={[{required:true,message: "Please enter task title"}]}>
                <Input placeholder="Enter task title" disabled={!!selectedTodo} />

            </Form.Item>

            <Form.Item label="Description" name="description">
            <Input.TextArea
              placeholder="Enter task description"
              rows={3}
            />
          </Form.Item>
          <Form.Item
            label="Completed"
            name="completed"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

        </Form>

    </Modal>
    
    </>)
}