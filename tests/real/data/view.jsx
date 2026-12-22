export class View0 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(0); this.setState({ open: !open, rest }) }
  render() { const { title = "t0", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View1 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(1); this.setState({ open: !open, rest }) }
  render() { const { title = "t1", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View2 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(2); this.setState({ open: !open, rest }) }
  render() { const { title = "t2", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View3 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(3); this.setState({ open: !open, rest }) }
  render() { const { title = "t3", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View4 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(4); this.setState({ open: !open, rest }) }
  render() { const { title = "t4", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View5 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(5); this.setState({ open: !open, rest }) }
  render() { const { title = "t5", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View6 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(6); this.setState({ open: !open, rest }) }
  render() { const { title = "t6", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View7 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(7); this.setState({ open: !open, rest }) }
  render() { const { title = "t7", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View8 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(8); this.setState({ open: !open, rest }) }
  render() { const { title = "t8", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View9 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(9); this.setState({ open: !open, rest }) }
  render() { const { title = "t9", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View10 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(10); this.setState({ open: !open, rest }) }
  render() { const { title = "t10", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View11 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(11); this.setState({ open: !open, rest }) }
  render() { const { title = "t11", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View12 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(12); this.setState({ open: !open, rest }) }
  render() { const { title = "t12", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View13 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(13); this.setState({ open: !open, rest }) }
  render() { const { title = "t13", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View14 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(14); this.setState({ open: !open, rest }) }
  render() { const { title = "t14", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View15 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(15); this.setState({ open: !open, rest }) }
  render() { const { title = "t15", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View16 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(16); this.setState({ open: !open, rest }) }
  render() { const { title = "t16", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View17 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(17); this.setState({ open: !open, rest }) }
  render() { const { title = "t17", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View18 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(18); this.setState({ open: !open, rest }) }
  render() { const { title = "t18", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
export class View19 extends Component {
  state = { open: false, items: [1,2,3], ...this.props.defaults };
  toggle = async (e) => { e?.preventDefault(); const { open, ...rest } = this.state; await wait(19); this.setState({ open: !open, rest }) }
  render() { const { title = "t19", onClose } = this.props; return <div className={`box ${title}`} onClick={this.toggle}>
     {this.state.items.map((x, i) => <Item key={i} value={x ** 2} {...this.props}>text {x}</Item>)} {onClose && <button disabled>Close</button>}</div>; }
}
