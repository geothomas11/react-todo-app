import React,{Component} from "react";
import axios from "axios";
import {Card,Header,Form,Input,Icon, ItemDescription} from "semantic-ui-react";

let endpoints = "http://localhost:7777";

class Todolist extends Component{
    constructor(props){
        super(props);

        this.state ={
            task:"",
            Item:[],  
        };
    }
  componentDidMount(){
    this.getTask();
  }

  render(){
    return(
        <div>
            <div className="row">

                <Header className="header" as="h2" color="yellow">
                    TO DO LIST
                </Header>
            </div>
            <div className="row">
                <Form onSubmit={this.onSubmit}>
                    <input
                     type="text"
                     name="task"
                     onChange={this.onChange}
                     value={this.state.task}
                     fluid
                     placeholder="Create a task"
                     />
                </Form>
            </div>
        </div>
    )
  }
}

