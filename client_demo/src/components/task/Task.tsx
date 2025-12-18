import { useQuery, useMutation } from "@apollo/client/react"
import { useState } from "react"
import { DELETE_TODO } from "../../graphql/mutations/Todo-Mutations"
import { GET_TODOS } from "../../graphql/queries/Todo-Queries"
import type { Todo } from "../../helper/Type"
import { Button } from "antd"
import { PlusOutlined } from '@ant-design/icons'
import { Flex, Space, Table, Tag } from 'antd';
import type { TableProps } from 'antd';
import TaskModal from "../modal/Task_modal"
export default function Task() {
  const { data, loading, refetch } = useQuery<{ todos: Todo[] }>(GET_TODOS)
  const [deleteTodo] = useMutation(DELETE_TODO)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [headerTitle, setHeaderTitle] = useState<string>("")
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null)
  function handleEdit(todo: any) {
    setSelectedTodo(todo);
    setHeaderTitle("Edit Task");
    setIsModalOpen(true);
  }

  async function handleDelete(id: number) {
    await deleteTodo({ variables: { id } });
    refetch();
  }

  const columns: TableProps['columns'] = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: "Completed",
      dataIndex: "completed",
      key: "completed",
      render: (value: boolean) => (value ? "✅" : "❌"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>

          <Button
            type="link"
            danger
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ]
  function handlerAdd() {
    setIsModalOpen(true)
    setHeaderTitle("Add Task")
  }


  return (<>
    <div>
      <div className=" flex justify-around m-12">
        <Button type="primary" icon={<PlusOutlined />} onClick={handlerAdd}>
          Add
        </Button>
      </div>
      <div className=" mx-5">
        <Table columns={columns} dataSource={data?.todos || []} />
      </div>
    </div>
    <TaskModal
      isModalOpen={isModalOpen}
      setIsModalOpen={setIsModalOpen}
      headerTitle={headerTitle}
      selectedTodo={selectedTodo} 
      refetchTodos={refetch}/>
  </>)
}