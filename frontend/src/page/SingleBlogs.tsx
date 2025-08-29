import { Form, useParams } from "react-router";

const SingleBlogs = () => {
  const { slug } = useParams();

  return (
    <div>
      Blog slug ${slug}
      <div className="">
        <Form method="post">
          <input title="Input box" name="title" />
          <button type="submit">Update Blog</button>
        </Form>
      </div>
    </div>
  );
};

export default SingleBlogs;
